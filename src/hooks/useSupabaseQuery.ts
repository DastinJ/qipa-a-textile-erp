import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import type { Database } from '@/integrations/supabase/types';
import { toast } from 'sonner';

type TallaType = Database['public']['Enums']['talla_tipo'];

export function useArtesanas() {
  return useQuery({
    queryKey: ['artesanas'],
    queryFn: async () => {
      const { data, error } = await supabase.from('artesanas').select('*').order('nombre');
      if (error) throw error;
      return data;
    },
  });
}

export function useArtesanasConDeuda() {
  return useQuery({
    queryKey: ['artesanas_con_deuda'],
    queryFn: async () => {
      const { data: artesanas, error } = await supabase.from('artesanas').select('*').order('nombre');
      if (error) throw error;
      const { data: deudas, error: e2 } = await supabase
        .from('deudas_artesanas')
        .select('artesana_id, faltante_kg, monto_bs')
        .eq('pagado', false);
      if (e2) throw e2;

      const deudaMap: Record<string, { kg: number; bs: number }> = {};
      for (const d of deudas || []) {
        if (!deudaMap[d.artesana_id]) deudaMap[d.artesana_id] = { kg: 0, bs: 0 };
        deudaMap[d.artesana_id].kg += Number(d.faltante_kg);
        deudaMap[d.artesana_id].bs += Number(d.monto_bs);
      }
      return (artesanas || []).map((a) => ({
        ...a,
        deuda_kg: deudaMap[a.id]?.kg || 0,
        deuda_bs: deudaMap[a.id]?.bs || 0,
      }));
    },
  });
}

export function useTiendas() {
  return useQuery({
    queryKey: ['tiendas'],
    queryFn: async () => {
      const { data, error } = await supabase.from('tiendas').select('*').order('nombre');
      if (error) throw error;
      return data;
    },
  });
}

export function useInventarioHilo(search?: string) {
  return useQuery({
    queryKey: ['inventario_hilo', search],
    queryFn: async () => {
      let q = supabase.from('inventario_hilo').select('*').order('codigo').order('color');
      if (search) {
        q = q.or(`color.ilike.%${search}%,lote.ilike.%${search}%,material.ilike.%${search}%,codigo.ilike.%${search}%`);
      }
      const { data, error } = await q;
      if (error) throw error;
      return data;
    },
  });
}

export function useEncargos(search?: string) {
  return useQuery({
    queryKey: ['encargos', search],
    queryFn: async () => {
      let q = supabase
        .from('encargos_padre')
        .select('*, artesanas(nombre), tiendas(nombre)')
        .order('created_at', { ascending: false });
      if (search) {
        q = q.or(`prenda.ilike.%${search}%,ticket_num.eq.${parseInt(search) || 0}`);
      }
      const { data, error } = await q;
      if (error) throw error;
      return data;
    },
  });
}

export function useColoresHijo(encargoId: string) {
  return useQuery({
    queryKey: ['colores_hijo', encargoId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('colores_hijo')
        .select('*')
        .eq('encargo_id', encargoId);
      if (error) throw error;
      return data;
    },
    enabled: !!encargoId,
  });
}

export function useDeudasArtesana(artesanaId: string) {
  return useQuery({
    queryKey: ['deudas', artesanaId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('deudas_artesanas')
        .select('*, encargos_padre(ticket_num, prenda)')
        .eq('artesana_id', artesanaId)
        .order('created_at', { ascending: false });
      if (error) throw error;
      return data;
    },
    enabled: !!artesanaId,
  });
}

export function useEncargosArtesana(artesanaId: string) {
  return useQuery({
    queryKey: ['encargos_artesana', artesanaId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('encargos_padre')
        .select('*, tiendas(nombre)')
        .eq('artesana_id', artesanaId)
        .order('fecha_inicio', { ascending: false });
      if (error) throw error;
      return data;
    },
    enabled: !!artesanaId,
  });
}

export function useInventarioTienda(tiendaId: string) {
  return useQuery({
    queryKey: ['inventario_tienda', tiendaId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('inventario_tienda')
        .select('*')
        .eq('tienda_id', tiendaId);
      if (error) throw error;
      return data;
    },
    enabled: !!tiendaId,
  });
}

export function useDashboardStats() {
  return useQuery({
    queryKey: ['dashboard_stats'],
    queryFn: async () => {
      const [encargos, hilo, deudas, invTienda] = await Promise.all([
        supabase.from('encargos_padre').select('id', { count: 'exact' }).eq('estado', 'activo'),
        supabase.from('inventario_hilo').select('peso_disponible_kg'),
        supabase.from('deudas_artesanas').select('monto_bs').eq('pagado', false),
        supabase.from('inventario_tienda').select('cantidad, cantidad_vendida'),
      ]);

      const stockTotal = (hilo.data || []).reduce((s, r) => s + Number(r.peso_disponible_kg), 0);
      const deudaTotal = (deudas.data || []).reduce((s, r) => s + Number(r.monto_bs), 0);
      const prendasEnTiendas = (invTienda.data || []).reduce((s, r) => s + (Number(r.cantidad) - Number(r.cantidad_vendida)), 0);

      return {
        encargosActivos: encargos.count || 0,
        stockHiloKg: stockTotal,
        deudasPendientesBs: deudaTotal,
        prendasEnTiendas,
      };
    },
  });
}

// Mutations
export function useInsertHilo() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      codigo: string; color: string; material: string; lote?: string; titulo?: string;
      peso_total_kg: number; peso_disponible_kg: number; empresa_origen: string;
      precio_kg_bs?: number;
    }) => {
      const insertData = {
        ...data,
        stock_actual_kg: data.peso_disponible_kg,
        fecha_registro: new Date().toISOString(),
      };
      const { data: result, error } = await supabase.from('inventario_hilo').insert(insertData).select().single();
      if (error) throw error;
      return result;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['inventario_hilo'] });
      qc.invalidateQueries({ queryKey: ['dashboard_stats'] });
      toast.success('Hilo registrado correctamente');
    },
    onError: (e) => toast.error('Error: ' + e.message),
  });
}

export function useInsertArtesana() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: { nombre: string; telefono?: string; notas?: string }) => {
      const { data: result, error } = await supabase.from('artesanas').insert(data).select().single();
      if (error) throw error;
      return result;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['artesanas'] });
      qc.invalidateQueries({ queryKey: ['artesanas_con_deuda'] });
      toast.success('Artesana registrada');
    },
    onError: (e) => toast.error('Error: ' + e.message),
  });
}

export function useInsertTienda() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: { nombre: string; contacto?: string; direccion?: string; tipo?: string }) => {
      const { data: result, error } = await supabase.from('tiendas').insert(data).select().single();
      if (error) throw error;
      return result;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['tiendas'] });
      toast.success('Registrado correctamente');
    },
    onError: (e) => toast.error('Error: ' + e.message),
  });
}

export function useInsertEncargo() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      artesana_id: string; tienda_id: string; prenda: string;
      talla: TallaType; es_muestra?: boolean; cantidad_prendas?: number;
      fecha_inicio?: string;
      colores: { color: string; peso_kg: number; inventario_hilo_id?: string }[];
    }) => {
      const { colores, fecha_inicio, ...encargo } = data;
      const totalHilo = colores.reduce((s, c) => s + c.peso_kg, 0);
      const insertData: Record<string, unknown> = {
        artesana_id: encargo.artesana_id,
        tienda_id: encargo.tienda_id,
        prenda: encargo.prenda,
        talla: encargo.talla,
        es_muestra: encargo.es_muestra ?? false,
        cantidad_prendas: encargo.cantidad_prendas ?? 1,
        hilo_dado_kg: totalHilo,
      };
      if (fecha_inicio) insertData.fecha_inicio = fecha_inicio;

      const { data: padre, error } = await supabase
        .from('encargos_padre')
        .insert(insertData as any)
        .select()
        .single();
      if (error) throw error;

      if (colores.length > 0) {
        const hijos = colores.map((c) => ({
          encargo_id: padre.id,
          color: c.color,
          peso_kg: c.peso_kg,
          inventario_hilo_id: c.inventario_hilo_id || null,
        }));
        const { error: e2 } = await supabase.from('colores_hijo').insert(hijos);
        if (e2) throw e2;
      }

      for (const c of colores) {
        if (c.inventario_hilo_id) {
          const { data: inv } = await supabase
            .from('inventario_hilo')
            .select('peso_disponible_kg')
            .eq('id', c.inventario_hilo_id)
            .single();
          if (inv) {
            await supabase
              .from('inventario_hilo')
              .update({ peso_disponible_kg: Number(inv.peso_disponible_kg) - c.peso_kg })
              .eq('id', c.inventario_hilo_id);
          }
        }
      }

      return padre;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['encargos'] });
      qc.invalidateQueries({ queryKey: ['inventario_hilo'] });
      qc.invalidateQueries({ queryKey: ['dashboard_stats'] });
      toast.success('Encargo creado correctamente');
    },
    onError: (e) => toast.error('Error: ' + e.message),
  });
}

export function useConciliarEncargo() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      encargo_id: string;
      artesana_id: string;
      peso_prenda_final_kg: number;
      peso_balanza_final_kg: number;
      conos_finales: number;
      hilo_faltante_kg: number;
      es_merma: boolean;
      desc_hilo_bs: number;
    }) => {
      const updateData: Record<string, unknown> = {
        peso_prenda_final_kg: data.peso_prenda_final_kg,
        peso_balanza_final_kg: data.peso_balanza_final_kg,
        conos_finales: data.conos_finales,
        hilo_faltante_kg: data.hilo_faltante_kg,
        es_merma: data.es_merma,
        desc_hilo_bs: data.desc_hilo_bs,
        estado: 'finalizado' as const,
        fecha_fin: new Date().toISOString(),
      };
      const { error } = await supabase
        .from('encargos_padre')
        .update(updateData as any)
        .eq('id', data.encargo_id);
      if (error) throw error;

      if (data.hilo_faltante_kg > 0 && !data.es_merma) {
        const { error: e2 } = await supabase.from('deudas_artesanas').insert({
          artesana_id: data.artesana_id,
          encargo_id: data.encargo_id,
          faltante_kg: data.hilo_faltante_kg,
          monto_bs: data.desc_hilo_bs,
        });
        if (e2) throw e2;
      }
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['encargos'] });
      qc.invalidateQueries({ queryKey: ['dashboard_stats'] });
      qc.invalidateQueries({ queryKey: ['artesanas_con_deuda'] });
      toast.success('Encargo conciliado correctamente');
    },
    onError: (e) => toast.error('Error: ' + e.message),
  });
}
