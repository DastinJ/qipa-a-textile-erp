import { Wifi, WifiOff, CloudUpload } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';

export default function TopBar({ title }: { title: string }) {
  const { isOnline, pendingOps } = useAppStore();

  return (
    <header className="sticky top-0 z-40 flex items-center justify-between bg-primary px-4 py-3 text-primary-foreground shadow-md">
      <h1 className="text-lg font-bold tracking-tight">{title}</h1>
      <div className="flex items-center gap-2">
        {pendingOps.length > 0 && (
          <span className="flex items-center gap-1 rounded-full bg-warning/20 px-2 py-0.5 text-xs font-medium text-warning">
            <CloudUpload className="h-3.5 w-3.5" />
            {pendingOps.length}
          </span>
        )}
        {isOnline ? (
          <Wifi className="h-5 w-5 text-success" />
        ) : (
          <WifiOff className="h-5 w-5 text-destructive" />
        )}
      </div>
    </header>
  );
}
