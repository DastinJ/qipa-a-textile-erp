import {
  Dialog, DialogContent, DialogHeader, DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { useState, useMemo } from 'react';
import { useConciliarEncargo } from '@/hooks/useSupabaseQuery';
import { calcularHiloFaltante, calcularDeudaBS, formatKg, formatBs } from '@/lib/calculations';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';

interface Props {
  open: boolean;
  encargo: {
    id: string;
    artesana_id: string;
    ticket_num: number;
    prenda: string;
    hilo_dado_kg: number;
    artesanas?: { nombre: string };
  };
  onClose: () => void;
}

export default function ConciliacionModal({ open, encargo, onClose }: Props) {
  const conciliar = useConciliarEncargo();
  const [pesoPrenda, setPesoPrenda] = useState('');
  const [pesoBalanza, setPesoBalanza] = useState('');
  const [conosFinales, setConosFinales] = useState('');
  const [esMerma, setEsMerma] = useState(false);

  const hiloDado = Number(encargo.hilo_dado_kg);
  const pp = parseFloat(pesoPrenda) || 0;
  const pb = parseFloat(pesoBalanza) || 0;
  const conos = parseInt(conosFinales) || 0;

  const faltante = useMemo(() => {
    if (!pp && !pb) return 0;
    return Math.max(0, calcularHiloFaltante(hiloDado, pp, pb, conos));
  }, [hiloDado, pp, pb, conos]);

  const deudaBs = useMemo(() => {
    return esMerma ? 0 : calcularDeudaBS(faltante);
  }, [faltante, esMerma]);

  const taraTotal = conos * 0.036;
  const hiloDevueltoReal = Math.max(0, pb - taraTotal);

  const handleSubmit = () => {
    if (!pesoPrenda || !pesoBalanza || !conosFinales) {
      return;
    }
    conciliar.mutate(
      {
        encargo_id: encargo.id,
        artesana_id: encargo.artesana_id,
        peso_prenda_final_kg: pp,
        peso_balanza_final_kg: pb,
        conos_finales: conos,
        hilo_faltante_kg: faltante,
        es_merma: esMerma,
        desc_hilo_bs: esMerma ? 0 : deudaBs,
      },
      {
        onSuccess: () => {
          onClose();
          setPesoPrenda(''); setPesoBalanza(''); setConosFinales(''); setEsMerma(false);
        },
      }
    );
  };

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-md mx-4 max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl">
            Recibir Prenda — #{encargo.ticket_num}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 mt-2">
          {/* Info del encargo */}
          <div className="rounded-lg bg-muted p-3 text-sm space-y-1">
            <p><strong>Prenda:</strong> {encargo.prenda}</p>
            <p><strong>Artesana:</strong> {encargo.artesanas?.nombre || '—'}</p>
            <p><strong>Hilo Dado:</strong> <span className="font-mono font-bold">{formatKg(hiloDado)}</span></p>
          </div>

          {/* Inputs */}
          <div>
            <Label>Peso de la Prenda (Kg) *</Label>
            <Input
              type="number" step="0.001" min="0"
              value={pesoPrenda}
              onChange={(e) => setPesoPrenda(e.target.value)}
              placeholder="0.000"
              className="text-lg font-mono font-bold"
            />
          </div>

          <div>
            <Label>Peso Balanza Final Hilo (Kg) *</Label>
            <Input
              type="number" step="0.001" min="0"
              value={pesoBalanza}
              onChange={(e) => setPesoBalanza(e.target.value)}
              placeholder="0.000"
              className="text-lg font-mono font-bold"
            />
          </div>

          <div>
            <Label>Cantidad de Conos *</Label>
            <Input
              type="number" min="0"
              value={conosFinales}
              onChange={(e) => setConosFinales(e.target.value)}
              placeholder="0"
              className="text-lg font-mono font-bold"
            />
          </div>

          {/* Cálculos en vivo */}
          {(pp > 0 || pb > 0) && (
            <div className="rounded-lg border border-border p-3 space-y-2 text-sm">
              <p className="text-muted-foreground">
                Tara ({conos} conos × 0.036): <span className="font-mono font-bold text-foreground">{taraTotal.toFixed(3)} Kg</span>
              </p>
              <p className="text-muted-foreground">
                Hilo Devuelto Real: <span className="font-mono font-bold text-foreground">{hiloDevueltoReal.toFixed(3)} Kg</span>
              </p>
              <p className="text-muted-foreground">
                Fórmula: {hiloDado.toFixed(3)} - ({pp.toFixed(3)} + {hiloDevueltoReal.toFixed(3)})
              </p>
            </div>
          )}

          {/* Alerta de Faltante */}
          {faltante > 0 && (
            <div className="rounded-lg border-2 border-destructive/50 bg-destructive/5 p-4 space-y-3">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-destructive shrink-0" />
                <p className="font-bold text-destructive">
                  Faltante detectado: {formatKg(faltante)}
                </p>
              </div>
              <p className="text-sm text-muted-foreground">
                Deuda potencial: <span className="font-mono font-bold text-destructive">{formatBs(calcularDeudaBS(faltante))}</span> (480 Bs/Kg)
              </p>

              {/* Merma toggle */}
              <div className="flex items-center justify-between rounded-lg bg-card border border-border p-3">
                <div>
                  <p className="font-semibold text-foreground text-sm">¿Es Merma Justificada?</p>
                  <p className="text-xs text-muted-foreground">
                    {esMerma
                      ? 'Se registra como desperdicio natural (0 Bs)'
                      : 'Se cobra a la artesana'}
                  </p>
                </div>
                <Switch
                  checked={esMerma}
                  onCheckedChange={setEsMerma}
                />
              </div>

              {!esMerma && (
                <div className="rounded-md bg-destructive/10 px-3 py-2 text-sm font-semibold text-destructive">
                  💰 Cobro confirmado: {formatBs(deudaBs)}
                </div>
              )}
              {esMerma && (
                <div className="rounded-md bg-success/10 px-3 py-2 text-sm font-semibold text-success flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4" /> Merma perdonada — sin cobro
                </div>
              )}
            </div>
          )}

          {faltante === 0 && pp > 0 && (
            <div className="rounded-lg bg-success/10 border border-success/30 p-3 flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-success" />
              <p className="text-sm font-semibold text-success">Sin faltante — Todo en orden</p>
            </div>
          )}

          <Button
            onClick={handleSubmit}
            disabled={conciliar.isPending || !pesoPrenda || !pesoBalanza || !conosFinales}
            className="w-full text-base h-14 font-semibold"
          >
            {conciliar.isPending ? 'Procesando...' : 'Confirmar Conciliación'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
