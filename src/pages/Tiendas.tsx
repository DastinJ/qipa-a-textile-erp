import TopBar from '@/components/TopBar';
import { Plus, Store } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTiendas, useInsertTienda } from '@/hooks/useSupabaseQuery';
import { useState } from 'react';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function Tiendas() {
  const { data: tiendas, isLoading } = useTiendas();
  const insertMut = useInsertTienda();
  const [showModal, setShowModal] = useState(false);
  const [nombre, setNombre] = useState('');
  const [contacto, setContacto] = useState('');
  const [direccion, setDireccion] = useState('');

  const handleSubmit = () => {
    if (!nombre.trim()) return;
    insertMut.mutate(
      { nombre: nombre.trim(), contacto: contacto || undefined, direccion: direccion || undefined },
      { onSuccess: () => { setShowModal(false); setNombre(''); setContacto(''); setDireccion(''); } }
    );
  };

  return (
    <>
      <TopBar title="Tiendas / Clientes" />
      <div className="p-4 space-y-4">
        <Button onClick={() => setShowModal(true)} className="w-full gap-2 h-14 text-base font-semibold">
          <Plus className="h-5 w-5" />
          Agregar Tienda
        </Button>

        {isLoading ? (
          <div className="text-center py-8 text-muted-foreground">Cargando...</div>
        ) : !tiendas?.length ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="rounded-full bg-muted p-4 mb-3">
              <Store className="h-10 w-10 text-muted-foreground" />
            </div>
            <p className="text-lg font-semibold text-foreground">Sin tiendas</p>
          </div>
        ) : (
          <div className="space-y-3">
            {tiendas.map((t) => (
              <div key={t.id} className="rounded-xl border border-border bg-card p-4 shadow-sm">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-semibold text-card-foreground">{t.nombre}</h3>
                </div>
                {t.contacto && <p className="text-sm text-muted-foreground mt-1">{t.contacto}</p>}
                {t.direccion && <p className="text-xs text-muted-foreground">{t.direccion}</p>}
              </div>
            ))}
          </div>
        )}
      </div>

      <Dialog open={showModal} onOpenChange={(o) => !o && setShowModal(false)}>
        <DialogContent className="max-w-md mx-4">
          <DialogHeader><DialogTitle className="text-xl">Nueva Tienda</DialogTitle></DialogHeader>
          <div className="space-y-4 mt-2">
            <div>
              <Label>Nombre *</Label>
              <Input value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder="Nombre de la tienda" />
            </div>
            <div>
              <Label>Contacto</Label>
              <Input value={contacto} onChange={(e) => setContacto(e.target.value)} placeholder="Teléfono o email" />
            </div>
            <div>
              <Label>Dirección</Label>
              <Input value={direccion} onChange={(e) => setDireccion(e.target.value)} placeholder="Dirección física" />
            </div>
            <Button onClick={handleSubmit} disabled={insertMut.isPending} className="w-full h-14 text-base font-semibold">
              {insertMut.isPending ? 'Guardando...' : 'Registrar Tienda'}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
