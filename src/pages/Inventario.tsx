import TopBar from '@/components/TopBar';
import { Plus, Search, Package } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useState } from 'react';
import NuevoHiloModal from '@/components/inventario/NuevoHiloModal';
import { useInventarioHilo } from '@/hooks/useSupabaseQuery';
import { formatKg } from '@/lib/calculations';

export default function Inventario() {
  const [search, setSearch] = useState('');
  const [showNuevo, setShowNuevo] = useState(false);
  const { data: hilos, isLoading } = useInventarioHilo(search);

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

        {isLoading ? (
          <div className="text-center py-8 text-muted-foreground">Cargando...</div>
        ) : !hilos?.length ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="rounded-full bg-muted p-4 mb-3">
              <Package className="h-10 w-10 text-muted-foreground" />
            </div>
            <p className="text-lg font-semibold text-foreground">Sin registros</p>
            <p className="text-sm text-muted-foreground mt-1">Agrega tu primer lote de hilo</p>
          </div>
        ) : (
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">{hilos.length} registros</p>
            {hilos.map((h) => (
              <div key={h.id} className="rounded-xl border border-border bg-card p-3 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold font-mono text-primary">
                        {(h as any).codigo || '—'}
                      </span>
                      <h3 className="font-semibold text-card-foreground truncate">{h.color}</h3>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {h.material} · Lote {h.lote || '—'} · {h.titulo || '—'}
                    </p>
                  </div>
                  <div className="text-right shrink-0 ml-2">
                    <p className="text-sm font-bold text-foreground font-mono">
                      {formatKg(Number(h.peso_disponible_kg))}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      de {formatKg(Number(h.peso_total_kg))}
                    </p>
                  </div>
                </div>
                {Number(h.peso_disponible_kg) < 0.1 && Number(h.peso_disponible_kg) > 0 && (
                  <div className="mt-2 rounded-md bg-warning/10 px-2 py-1 text-xs font-medium text-warning">
                    ⚠ Stock bajo
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <NuevoHiloModal open={showNuevo} onClose={() => setShowNuevo(false)} />
    </>
  );
}
