import TopBar from '@/components/TopBar';
import { Plus, Users, Phone, History } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useArtesanasConDeuda, useInsertArtesana } from '@/hooks/useSupabaseQuery';
import { useState } from 'react';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { formatKg, formatBs } from '@/lib/calculations';
import HistorialEncargoModal from '@/components/artesanas/HistorialEncargoModal';

export default function Artesanas() {
  const { data: artesanas, isLoading } = useArtesanasConDeuda();
  const insertMut = useInsertArtesana();
  const [showModal, setShowModal] = useState(false);
  const [nombre, setNombre] = useState('');
  const [telefono, setTelefono] = useState('');
  const [notas, setNotas] = useState('');
  const [artesanaHistorial, setArtesanaHistorial] = useState<{ id: string; nombre: string } | null>(null);

  const handleSubmit = () => {
    if (!nombre.trim()) return;
    insertMut.mutate(
      { nombre: nombre.trim(), telefono: telefono || undefined, notas: notas || undefined },
      { onSuccess: () => { setShowModal(false); setNombre(''); setTelefono(''); setNotas(''); } }
    );
  };

  return (
    <>
      <TopBar title="Artesanas" />
      <div className="p-4 space-y-4">
        <Button onClick={() => setShowModal(true)} className="w-full gap-2 h-14 text-base font-semibold">
          <Plus className="h-5 w-5" />
          Registrar Artesana
        </Button>

        {isLoading ? (
          <div className="text-center py-8 text-muted-foreground">Cargando...</div>
        ) : !artesanas?.length ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="rounded-full bg-muted p-4 mb-3">
              <Users className="h-10 w-10 text-muted-foreground" />
            </div>
            <p className="text-lg font-semibold text-foreground">Sin artesanas</p>
            <p className="text-sm text-muted-foreground mt-1">Registra la primera artesana</p>
          </div>
        ) : (
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">{artesanas.length} artesanas</p>
            {artesanas.map((a) => (
              <div key={a.id} className="rounded-xl border border-border bg-card p-4 shadow-sm">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="font-semibold text-card-foreground text-base">{a.nombre}</h3>
                    {a.telefono && (
                      <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                        <Phone className="h-3.5 w-3.5" /> {a.telefono}
                      </p>
                    )}
                    {a.notas && <p className="text-xs text-muted-foreground mt-1">{a.notas}</p>}
                  </div>
                  <div className={`text-right shrink-0 ml-3 rounded-lg px-3 py-2 ${
                    a.deuda_kg > 0
                      ? 'bg-destructive/10 border border-destructive/30'
                      : 'bg-success/10 border border-success/30'
                  }`}>
                    {a.deuda_kg > 0 ? (
                      <>
                        <p className="text-xs font-bold text-destructive">Deuda</p>
                        <p className="text-sm font-mono font-bold text-destructive">
                          {formatKg(a.deuda_kg)}
                        </p>
                        <p className="text-sm font-mono font-bold text-destructive">
                          {formatBs(a.deuda_bs)}
                        </p>
                      </>
                    ) : (
                      <p className="text-xs font-semibold text-success">Sin deuda</p>
                    )}
                  </div>
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  className="w-full gap-2 font-semibold"
                  onClick={() => setArtesanaHistorial({ id: a.id, nombre: a.nombre })}
                >
                  <History className="h-4 w-4" />
                  Ver Historial de Encargos
                </Button>
              </div>
            ))}
          </div>
        )}
      </div>

      <Dialog open={showModal} onOpenChange={(o) => !o && setShowModal(false)}>
        <DialogContent className="max-w-md mx-4">
          <DialogHeader><DialogTitle className="text-xl">Nueva Artesana</DialogTitle></DialogHeader>
          <div className="space-y-4 mt-2">
            <div>
              <Label>Nombre completo *</Label>
              <Input value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder="Nombre de la artesana" />
            </div>
            <div>
              <Label>Teléfono / CI</Label>
              <Input value={telefono} onChange={(e) => setTelefono(e.target.value)} placeholder="Opcional" />
            </div>
            <div>
              <Label>Notas</Label>
              <Textarea value={notas} onChange={(e) => setNotas(e.target.value)} placeholder="Observaciones" />
            </div>
            <Button onClick={handleSubmit} disabled={insertMut.isPending} className="w-full h-14 text-base font-semibold">
              {insertMut.isPending ? 'Guardando...' : 'Registrar Artesana'}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <HistorialEncargoModal
        open={!!artesanaHistorial}
        artesana={artesanaHistorial}
        onClose={() => setArtesanaHistorial(null)}
      />
    </>
  );
}
