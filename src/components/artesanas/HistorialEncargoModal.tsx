import {
  Dialog, DialogContent, DialogHeader, DialogTitle,
} from '@/components/ui/dialog';
import { useEncargosArtesana } from '@/hooks/useSupabaseQuery';
import { formatKg } from '@/lib/calculations';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { ClipboardList } from 'lucide-react';

interface Props {
  open: boolean;
  artesana: {
    id: string;
    nombre: string;
  } | null;
  onClose: () => void;
}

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

export default function HistorialEncargoModal({ open, artesana, onClose }: Props) {
  const { data: encargos, isLoading } = useEncargosArtesana(artesana?.id || '');

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl">
            Historial de Encargos - {artesana?.nombre || ''}
          </DialogTitle>
        </DialogHeader>

        <div className="mt-4">
          {isLoading ? (
            <div className="text-center py-8 text-muted-foreground">Cargando historial...</div>
          ) : !encargos?.length ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="rounded-full bg-muted p-4 mb-3">
                <ClipboardList className="h-10 w-10 text-muted-foreground" />
              </div>
              <p className="text-base font-semibold text-foreground">Sin encargos registrados</p>
              <p className="text-sm text-muted-foreground mt-1">
                Esta artesana aún no tiene encargos asignados
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground font-semibold">
                {encargos.length} {encargos.length === 1 ? 'encargo' : 'encargos'} en total
              </p>

              <div className="space-y-3">
                {encargos.map((e: any) => (
                  <div key={e.id} className="rounded-xl border border-border bg-card p-4 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm font-mono font-bold text-primary">
                          #{e.ticket_num}
                        </span>
                        <Badge variant="outline" className={ESTADO_COLORS[e.estado] || ''}>
                          {ESTADO_LABELS[e.estado] || e.estado}
                        </Badge>
                        {e.es_muestra && (
                          <Badge variant="outline" className="bg-accent/10 text-accent-foreground border-accent/30 text-xs">
                            Muestra
                          </Badge>
                        )}
                      </div>
                      <span className="text-xs font-semibold text-muted-foreground bg-muted px-2 py-1 rounded">
                        {e.talla}
                      </span>
                    </div>

                    <h3 className="font-bold text-card-foreground text-base mb-2">{e.prenda}</h3>

                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <p className="text-xs text-muted-foreground">Destino</p>
                        <p className="font-semibold text-foreground">{e.tiendas?.nombre || '—'}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Hilo Dado</p>
                        <p className="font-mono font-bold text-foreground">
                          {formatKg(Number(e.hilo_dado_kg))}
                        </p>
                      </div>
                    </div>

                    <div className="mt-3 pt-3 border-t border-border flex items-center justify-between text-xs">
                      <div>
                        <span className="text-muted-foreground">Inicio: </span>
                        <span className="font-semibold text-foreground">
                          {formatFecha(e.fecha_inicio)}
                        </span>
                      </div>
                      {e.fecha_fin && (
                        <div>
                          <span className="text-muted-foreground">Fin: </span>
                          <span className="font-semibold text-success">
                            {formatFecha(e.fecha_fin)}
                          </span>
                        </div>
                      )}
                    </div>

                    {e.estado === 'finalizado' && e.hilo_faltante_kg && Number(e.hilo_faltante_kg) > 0 && (
                      <div className="mt-2 rounded-md bg-destructive/10 px-3 py-2 text-sm">
                        <p className="font-semibold text-destructive">
                          Faltante: {formatKg(Number(e.hilo_faltante_kg))}
                          {e.es_merma && <span className="ml-2 text-xs">(Merma)</span>}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
