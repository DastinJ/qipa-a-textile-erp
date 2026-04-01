import TopBar from '@/components/TopBar';
import { Plus, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useState } from 'react';
import NuevoEncargoModal from '@/components/encargos/NuevoEncargoModal';

export default function Encargos() {
  const [search, setSearch] = useState('');
  const [showNuevo, setShowNuevo] = useState(false);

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

        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="rounded-full bg-muted p-4 mb-3">
            <ClipboardIcon className="h-10 w-10 text-muted-foreground" />
          </div>
          <p className="text-lg font-semibold text-foreground">Sin encargos</p>
          <p className="text-sm text-muted-foreground mt-1">
            Crea tu primer encargo de producción
          </p>
        </div>
      </div>

      <NuevoEncargoModal open={showNuevo} onClose={() => setShowNuevo(false)} />
    </>
  );
}

function ClipboardIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="8" height="4" x="8" y="2" rx="1" ry="1" /><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" /><path d="M12 11h4" /><path d="M12 16h4" /><path d="M8 11h.01" /><path d="M8 16h.01" />
    </svg>
  );
}
