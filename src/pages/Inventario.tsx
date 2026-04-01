import TopBar from '@/components/TopBar';
import { Plus, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useState } from 'react';
import NuevoHiloModal from '@/components/inventario/NuevoHiloModal';

export default function Inventario() {
  const [search, setSearch] = useState('');
  const [showNuevo, setShowNuevo] = useState(false);

  return (
    <>
      <TopBar title="Inventario de Hilo" />
      <div className="p-4 space-y-4">
        {/* Search + Add */}
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar por color, lote..."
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

        {/* Empty state */}
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="rounded-full bg-muted p-4 mb-3">
            <Package className="h-10 w-10 text-muted-foreground" />
          </div>
          <p className="text-lg font-semibold text-foreground">Sin registros</p>
          <p className="text-sm text-muted-foreground mt-1">
            Agrega tu primer lote de hilo
          </p>
        </div>
      </div>

      <NuevoHiloModal open={showNuevo} onClose={() => setShowNuevo(false)} />
    </>
  );
}

function Package(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16.5 9.4 7.55 4.24" /><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /><polyline points="3.29 7 12 12 20.71 7" /><line x1="12" x2="12" y1="22" y2="12" />
    </svg>
  );
}
