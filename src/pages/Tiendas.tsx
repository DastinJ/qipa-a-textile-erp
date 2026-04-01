import TopBar from '@/components/TopBar';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';

const TIENDAS_INICIALES = ['Kanatofs', 'Walisuma', 'Tienda Oxfam', 'Carla', 'Spiros'];

export default function Tiendas() {
  return (
    <>
      <TopBar title="Tiendas / Clientes" />
      <div className="p-4 space-y-4">
        <Button className="w-full gap-2 h-14 text-base font-semibold">
          <Plus className="h-5 w-5" />
          Agregar Tienda
        </Button>

        <div className="space-y-3">
          {TIENDAS_INICIALES.map((t) => (
            <div key={t} className="rounded-xl border border-border bg-card p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold text-card-foreground">{t}</h3>
                <span className="text-xs rounded-full bg-muted px-2.5 py-1 text-muted-foreground font-medium">
                  0 prendas
                </span>
              </div>
              <p className="text-sm text-muted-foreground mt-1">Sin movimientos registrados</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
