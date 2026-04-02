import {
  Dialog, DialogContent, DialogHeader, DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue,
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { useState } from 'react';
import { toast } from 'sonner';
import { useArtesanas, useTiendas, useInventarioHilo, useInsertEncargo } from '@/hooks/useSupabaseQuery';
import AcuerdoModal from './AcuerdoModal';
import { Plus, Trash2 } from 'lucide-react';
import { format } from 'date-fns';

const TALLAS = ['XS', 'S', 'M', 'L', 'XL', 'UNICA'] as const;

interface ColorEntry {
  color: string;
  peso_kg: string;
  inventario_hilo_id: string;
}

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function NuevoEncargoModal({ open, onClose }: Props) {
  const { data: artesanas } = useArtesanas();
  const { data: tiendas } = useTiendas();
  const { data: hilos } = useInventarioHilo();
  const insertEncargo = useInsertEncargo();

  const [artesanaId, setArtesanaId] = useState('');
  const [tiendaId, setTiendaId] = useState('');
  const [prenda, setPrenda] = useState('');
  const [talla, setTalla] = useState('');
  const [esMuestra, setEsMuestra] = useState(false);
  const [cantidad, setCantidad] = useState('1');
  const [fechaInicio, setFechaInicio] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [colores, setColores] = useState<ColorEntry[]>([{ color: '', peso_kg: '', inventario_hilo_id: '' }]);
  const [showAcuerdo, setShowAcuerdo] = useState(false);

  const tiendaSeleccionada = tiendas?.find((t) => t.id === tiendaId);
  const esCarla = tiendaSeleccionada?.nombre?.toLowerCase() === 'carla';

  // Tiendas agrupadas
  const tiendasFisicas = tiendas?.filter((t) => (t as any).tipo === 'tienda') || [];
  const clientesExternos = tiendas?.filter((t) => (t as any).tipo !== 'tienda') || [];

  // Filter hilos: Carla → solo algodón, otros → solo alpaca
  const hilosFiltrados = hilos?.filter((h) => {
    const mat = h.material.toLowerCase();
    if (esCarla) {
      return mat.includes('algodón') || mat.includes('algodon');
    }
    return !mat.includes('algodón') && !mat.includes('algodon');
  }) || [];

  const addColor = () => setColores([...colores, { color: '', peso_kg: '', inventario_hilo_id: '' }]);
  const removeColor = (i: number) => setColores(colores.filter((_, idx) => idx !== i));
  const updateColor = (i: number, field: keyof ColorEntry, val: string) => {
    const updated = [...colores];
    updated[i] = { ...updated[i], [field]: val };
    if (field === 'inventario_hilo_id' && val) {
      const hilo = hilos?.find((h) => h.id === val);
      if (hilo) updated[i].color = hilo.color;
    }
    setColores(updated);
  };

  const totalPeso = colores.reduce((s, c) => s + (parseFloat(c.peso_kg) || 0), 0);

  const handleSubmit = () => {
    if (!artesanaId || !tiendaId || !prenda || !talla) {
      toast.error('Completa todos los campos obligatorios');
      return;
    }
    if (colores.some((c) => !c.color || !c.peso_kg)) {
      toast.error('Completa todos los colores y pesos');
      return;
    }
    setShowAcuerdo(true);
  };

  const handleAcuerdoAccept = () => {
    setShowAcuerdo(false);
    insertEncargo.mutate(
      {
        artesana_id: artesanaId,
        tienda_id: tiendaId,
        prenda,
        talla: talla as "XS" | "S" | "M" | "L" | "XL" | "UNICA",
        es_muestra: esMuestra,
        cantidad_prendas: parseInt(cantidad) || 1,
        fecha_inicio: new Date(fechaInicio).toISOString(),
        colores: colores.map((c) => ({
          color: c.color,
          peso_kg: parseFloat(c.peso_kg),
          inventario_hilo_id: c.inventario_hilo_id || undefined,
        })),
      },
      {
        onSuccess: () => {
          onClose();
          resetForm();
        },
      }
    );
  };

  const resetForm = () => {
    setArtesanaId(''); setTiendaId(''); setPrenda(''); setTalla('');
    setEsMuestra(false); setCantidad('1');
    setFechaInicio(format(new Date(), 'yyyy-MM-dd'));
    setColores([{ color: '', peso_kg: '', inventario_hilo_id: '' }]);
  };

  return (
    <>
      <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
        <DialogContent className="max-w-md mx-4 max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl">Nuevo Encargo</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-2">
            {/* Fecha de inicio */}
            <div>
              <Label>Fecha de Inicio *</Label>
              <Input
                type="date"
                value={fechaInicio}
                onChange={(e) => setFechaInicio(e.target.value)}
                className="font-mono"
              />
            </div>

            <div>
              <Label>Artesana *</Label>
              <Select value={artesanaId} onValueChange={setArtesanaId}>
                <SelectTrigger><SelectValue placeholder="Seleccionar artesana" /></SelectTrigger>
                <SelectContent>
                  {artesanas?.map((a) => (
                    <SelectItem key={a.id} value={a.id}>{a.nombre}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Destino agrupado */}
            <div>
              <Label>Destino (Cliente / Tienda) *</Label>
              <Select value={tiendaId} onValueChange={(v) => { setTiendaId(v); setColores([{ color: '', peso_kg: '', inventario_hilo_id: '' }]); }}>
                <SelectTrigger><SelectValue placeholder="Seleccionar destino" /></SelectTrigger>
                <SelectContent>
                  {tiendasFisicas.length > 0 && (
                    <SelectGroup>
                      <SelectLabel className="text-xs font-bold text-primary uppercase tracking-wider">🏪 Tiendas Físicas</SelectLabel>
                      {tiendasFisicas.map((t) => (
                        <SelectItem key={t.id} value={t.id}>{t.nombre}</SelectItem>
                      ))}
                    </SelectGroup>
                  )}
                  {clientesExternos.length > 0 && (
                    <SelectGroup>
                      <SelectLabel className="text-xs font-bold text-accent-foreground uppercase tracking-wider">👤 Clientes Externos</SelectLabel>
                      {clientesExternos.map((t) => (
                        <SelectItem key={t.id} value={t.id}>{t.nombre}</SelectItem>
                      ))}
                    </SelectGroup>
                  )}
                </SelectContent>
              </Select>
              {esCarla && (
                <p className="text-xs text-info mt-1 font-medium">ℹ Solo Algodón disponible para Carla</p>
              )}
            </div>

            <div>
              <Label>Prenda *</Label>
              <Input value={prenda} onChange={(e) => setPrenda(e.target.value)} placeholder="Ej: Sueter de Mujer cuello V" />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>Talla *</Label>
                <Select value={talla} onValueChange={setTalla}>
                  <SelectTrigger><SelectValue placeholder="Talla" /></SelectTrigger>
                  <SelectContent>
                    {TALLAS.map((t) => (
                      <SelectItem key={t} value={t}>{t}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Cantidad</Label>
                <Input type="number" min="1" value={cantidad} onChange={(e) => setCantidad(e.target.value)} />
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-lg border border-border p-3">
              <Checkbox id="muestra" checked={esMuestra} onCheckedChange={(v) => setEsMuestra(v === true)} />
              <Label htmlFor="muestra" className="cursor-pointer text-base">
                Es una <strong>Muestra</strong> (prototipo)
              </Label>
            </div>

            {/* Colores */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label className="text-base font-semibold">Colores de Hilo</Label>
                <Button type="button" variant="outline" size="sm" onClick={addColor} className="gap-1">
                  <Plus className="h-4 w-4" /> Color
                </Button>
              </div>

              {colores.map((c, i) => (
                <div key={i} className="rounded-lg border border-border p-3 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-muted-foreground">Color {i + 1}</span>
                    {colores.length > 1 && (
                      <Button type="button" variant="ghost" size="sm" onClick={() => removeColor(i)}>
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    )}
                  </div>
                  <div>
                    <Label className="text-xs">Seleccionar del inventario</Label>
                    <Select value={c.inventario_hilo_id} onValueChange={(v) => updateColor(i, 'inventario_hilo_id', v)}>
                      <SelectTrigger><SelectValue placeholder="Buscar hilo..." /></SelectTrigger>
                      <SelectContent>
                        {hilosFiltrados.map((h) => (
                          <SelectItem key={h.id} value={h.id}>
                            <span className="font-mono font-bold">{(h as any).codigo}</span> — {h.color} · {Number(h.peso_disponible_kg).toFixed(3)} Kg
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <Label className="text-xs">Color</Label>
                      <Input value={c.color} onChange={(e) => updateColor(i, 'color', e.target.value)} placeholder="Color" />
                    </div>
                    <div>
                      <Label className="text-xs">Peso (Kg)</Label>
                      <Input
                        type="number" step="0.001" min="0"
                        value={c.peso_kg}
                        onChange={(e) => updateColor(i, 'peso_kg', e.target.value)}
                        placeholder="0.000"
                        className="font-mono font-bold"
                      />
                    </div>
                  </div>
                </div>
              ))}

              {totalPeso > 0 && (
                <div className="text-right text-sm font-semibold text-foreground font-mono">
                  Total: {totalPeso.toFixed(3)} Kg
                </div>
              )}
            </div>

            <Button
              onClick={handleSubmit}
              disabled={insertEncargo.isPending}
              className="w-full text-base h-14 font-semibold"
            >
              {insertEncargo.isPending ? 'Guardando...' : 'Asignar Hilo a Artesana'}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <AcuerdoModal
        open={showAcuerdo}
        pesoKg={totalPeso}
        onAccept={handleAcuerdoAccept}
        onCancel={() => setShowAcuerdo(false)}
      />
    </>
  );
}
