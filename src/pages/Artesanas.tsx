import TopBar from '@/components/TopBar';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Artesanas() {
  return (
    <>
      <TopBar title="Artesanas" />
      <div className="p-4 space-y-4">
        <Button className="w-full gap-2 h-14 text-base font-semibold">
          <Plus className="h-5 w-5" />
          Registrar Artesana
        </Button>

        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="rounded-full bg-muted p-4 mb-3">
            <UsersIcon className="h-10 w-10 text-muted-foreground" />
          </div>
          <p className="text-lg font-semibold text-foreground">Sin artesanas</p>
          <p className="text-sm text-muted-foreground mt-1">
            Registra la primera artesana de tu red
          </p>
        </div>
      </div>
    </>
  );
}

function UsersIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}
