import TopBar from '@/components/TopBar';
import { Package, ClipboardList, Users, Store, AlertTriangle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

const modules = [
  {
    path: '/inventario',
    icon: Package,
    label: 'Inventario de Hilo',
    description: 'Gestionar stock de lana',
    color: 'bg-info/10 text-info',
  },
  {
    path: '/encargos',
    icon: ClipboardList,
    label: 'Encargos',
    description: 'Órdenes de producción',
    color: 'bg-primary/10 text-primary',
  },
  {
    path: '/artesanas',
    icon: Users,
    label: 'Artesanas',
    description: 'Red de producción',
    color: 'bg-success/10 text-success',
  },
  {
    path: '/tiendas',
    icon: Store,
    label: 'Tiendas',
    description: 'Clientes y distribución',
    color: 'bg-warning/10 text-warning',
  },
];

export default function Dashboard() {
  return (
    <>
      <TopBar title="Qipaña ERP" />
      <div className="p-4 space-y-4">
        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-3">
          <StatCard label="Encargos Activos" value="—" />
          <StatCard label="Stock Hilo (Kg)" value="—" />
          <StatCard label="Deudas Pendientes" value="—" />
          <StatCard label="Prendas en Tiendas" value="—" />
        </div>

        {/* Module Grid */}
        <h2 className="text-base font-semibold text-foreground pt-2">Módulos</h2>
        <div className="grid grid-cols-2 gap-3">
          {modules.map((m) => (
            <Link
              key={m.path}
              to={m.path}
              className="flex flex-col items-center gap-2 rounded-xl border border-border bg-card p-4 shadow-sm transition-shadow hover:shadow-md active:scale-[0.98]"
            >
              <div className={cn('rounded-full p-3', m.color)}>
                <m.icon className="h-7 w-7" />
              </div>
              <span className="text-sm font-semibold text-card-foreground text-center">{m.label}</span>
              <span className="text-xs text-muted-foreground text-center leading-tight">{m.description}</span>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-card p-3 shadow-sm">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="text-2xl font-bold text-foreground mt-1">{value}</p>
    </div>
  );
}
