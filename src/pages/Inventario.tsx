import TopBar from '@/components/TopBar';
import { Plus, Search, Package, TriangleAlert as AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useState, useMemo } from 'react';
import NuevoHiloModal from '@/components/inventario/NuevoHiloModal';
import { useInventarioHilo } from '@/hooks/useSupabaseQuery';
import { formatKg } from '@/lib/calculations';

export default function Inventario() {
  const [search, setSearch] = useState('');
  const [showNuevo, setShowNuevo] = useState(false);
  const [showBajoStock, setShowBajoStock] = useState(false);
  const { data: hilos, isLoading } = useInventarioHilo(search);

  const hilosFiltrados = useMemo(() => {
    if (!hilos) return [];
    if (showBajoStock) {
      return hilos.filter((h) => Number((h as any).stock_actual_kg || h.peso_disponible_kg) < 1.0);
    }
    return hilos;
  }, [hilos, showBajoStock]);

  return (
    <>
      <TopBar title="Inventario de Hilo" />
      <div className="p-4 space-y-4">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar por código, color, lote..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>
          <Button onClick={() => setShowNuevo(true)} className="gap-1 shrink-0">
            <Plus className="h-5 w-5" />
            <span className="hidden sm:inline">Nuevo</span>
          </Button>
        </div>

        <Button
          onClick={() => setShowBajoStock(!showBajoStock)}
          variant={showBajoStock ? 'default' : 'outline'}
          className="w-full gap-2 h-12 font-semibold"
        >
          <AlertTriangle className="h-5 w-5" />
          {showBajoStock ? 'Mostrar Todo el Inventario' : 'Ver Bajo Stock (< 1 Kg)'}
        </Button>

        {isLoading ? (
          <div className="text-center py-8 text-muted-foreground">Cargando...</div>
        ) : !hilosFiltrados?.length ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="rounded-full bg-muted p-4 mb-3">
              <Package className="h-10 w-10 text-muted-foreground" />
            </div>
            <p className="text-lg font-semibold text-foreground">
              {showBajoStock ? 'Sin hilo bajo stock' : 'Sin registros'}
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              {showBajoStock ? 'Todo el inventario tiene stock suficiente' : 'Agrega tu primer lote de hilo'}
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">
              {hilosFiltrados.length} registros {showBajoStock && '(bajo stock)'}
            </p>
            {hilosFiltrados.map((h) => {
              const stockActual = Number((h as any).stock_actual_kg || h.peso_disponible_kg);
              return (
                <div key={h.id} className="rounded-xl border border-border bg-card p-3 shadow-sm">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-base font-bold font-mono text-primary">
                          {h.codigo || '—'}
                        </span>
                        <h3 className="font-semibold text-card-foreground">{h.color}</h3>
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {h.titulo || '—'} · {h.material}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Lote {h.lote || '—'} · {(h as any).empresa_origen || '—'}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className={`text-sm font-bold font-mono ${stockActual < 1 ? 'text-destructive' : 'text-foreground'}`}>
                        {formatKg(stockActual)}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        de {formatKg(Number(h.peso_total_kg))}
                      </p>
                    </div>
                  </div>
                  {stockActual < 1.0 && stockActual > 0 && (
                    <div className="mt-2 rounded-md bg-destructive/10 px-2 py-1 text-xs font-medium text-destructive flex items-center gap-1">
                      <AlertTriangle className="h-3.5 w-3.5" />
                      Stock bajo
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      <NuevoHiloModal open={showNuevo} onClose={() => setShowNuevo(false)} />
    </>
  );
}
