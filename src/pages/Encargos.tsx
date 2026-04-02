import TopBar from '@/components/TopBar';
import { Plus, Search, ClipboardList } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useState } from 'react';
import NuevoEncargoModal from '@/components/encargos/NuevoEncargoModal';
import ConciliacionModal from '@/components/encargos/ConciliacionModal';
import { useEncargos } from '@/hooks/useSupabaseQuery';
import { formatKg } from '@/lib/calculations';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

const ESTADO_COLORS: Record<string, string> = {
  activo: 'bg-info/10 text-info border-info/30',
  en_conciliacion: 'bg-warning/10 text-warning border-warning/30',
  finalizado: 'bg-success/10 text-success border-success/30',
  entregado: 'bg-muted text-muted-foreground border-border',
};

const ESTADO_LABELS: Record<string, string> = {
  activo: 'Activo',
  en_conciliacion: 'Conciliación',
  finalizado: 'Finalizado',
  entregado: 'Entregado',
};

function formatFecha(dateStr: string | null | undefined): string {
  if (!dateStr) return '—';
  try {
    return format(new Date(dateStr), 'dd/MMM/yyyy', { locale: es });
  } catch {
    return '—';
  }
}

export default function Encargos() {
  const [search, setSearch] = useState('');
  const [showNuevo, setShowNuevo] = useState(false);
  const [conciliacionEncargo, setConciliacionEncargo] = useState<any>(null);
  const { data: encargos, isLoading } = useEncargos(search);

  return (
    <>
      <TopBar title="Encargos" />
      <div className="p-4 space-y-4">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Buscar encargo..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
          </div>
          <Button onClick={() => setShowNuevo(true)} className="gap-1 shrink-0">
            <Plus className="h-5 w-5" />
            <span className="hidden sm:inline">Nuevo</span>
          </Button>
        </div>

        {isLoading ? (
          <div className="text-center py-8 text-muted-foreground">Cargando...</div>
        ) : !encargos?.length ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="rounded-full bg-muted p-4 mb-3">
              <ClipboardList className="h-10 w-10 text-muted-foreground" />
            </div>
            <p className="text-lg font-semibold text-foreground">Sin encargos</p>
            <p className="text-sm text-muted-foreground mt-1">Crea tu primer encargo de producción</p>
          </div>
        ) : (
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">{encargos.length} encargos</p>
            {encargos.map((e: any) => (
              <div key={e.id} className="rounded-xl border border-border bg-card p-3 shadow-sm">
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-mono font-bold text-primary">#{e.ticket_num}</span>
                    <Badge variant="outline" className={ESTADO_COLORS[e.estado] || ''}>
                      {ESTADO_LABELS[e.estado] || e.estado}
                    </Badge>
                    {e.es_muestra && (
                      <Badge variant="outline" className="bg-accent/10 text-accent-foreground border-accent/30 text-xs">
                        Muestra
                      </Badge>
                    )}
                  </div>
                  <span className="text-xs text-muted-foreground">{e.talla}</span>
                </div>
                <h3 className="font-semibold text-card-foreground">{e.prenda}</h3>
                <div className="flex items-center justify-between mt-1">
                  <p className="text-sm text-muted-foreground">
                    {e.artesanas?.nombre || '—'} → {e.tiendas?.nombre || '—'}
                  </p>
                  <span className="text-xs font-mono font-medium text-foreground">
                    {formatKg(Number(e.hilo_dado_kg))}
                  </span>
                </div>
                {/* Dates row */}
                <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground">
                  <span>📅 Inicio: <strong className="text-foreground">{formatFecha(e.fecha_inicio)}</strong></span>
                  {e.fecha_fin && (
                    <span>✅ Fin: <strong className="text-foreground">{formatFecha(e.fecha_fin)}</strong></span>
                  )}
                </div>
                {/* Conciliación button */}
                {e.estado === 'activo' && (
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full mt-2 text-sm font-semibold border-primary/30 text-primary"
                    onClick={() => setConciliacionEncargo(e)}
                  >
                    Recibir Prenda
                  </Button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <NuevoEncargoModal open={showNuevo} onClose={() => setShowNuevo(false)} />
      {conciliacionEncargo && (
        <ConciliacionModal
          open={!!conciliacionEncargo}
          encargo={conciliacionEncargo}
          onClose={() => setConciliacionEncargo(null)}
        />
      )}
    </>
  );
}
