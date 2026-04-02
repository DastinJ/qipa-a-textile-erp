import TopBar from '@/components/TopBar';
import { Plus, Store, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTiendas, useInsertTienda } from '@/hooks/useSupabaseQuery';
import { useState } from 'react';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';

export default function Tiendas() {
  const { data: tiendas, isLoading } = useTiendas();
  const insertMut = useInsertTienda();
  const [showModal, setShowModal] = useState(false);
  const [nombre, setNombre] = useState('');
  const [contacto, setContacto] = useState('');
  const [direccion, setDireccion] = useState('');
  const [tipo, setTipo] = useState('cliente');

  const handleSubmit = () => {
    if (!nombre.trim()) return;
    insertMut.mutate(
      { nombre: nombre.trim(), contacto: contacto || undefined, direccion: direccion || undefined, tipo },
      { onSuccess: () => { setShowModal(false); setNombre(''); setContacto(''); setDireccion(''); setTipo('cliente'); } }
    );
  };

  const tiendasFisicas = tiendas?.filter((t) => (t as any).tipo === 'tienda') || [];
  const clientes = tiendas?.filter((t) => (t as any).tipo !== 'tienda') || [];

  return (
    <>
      <TopBar title="Tiendas / Clientes" />
      <div className="p-4 space-y-4">
        <Button onClick={() => setShowModal(true)} className="w-full gap-2 h-14 text-base font-semibold">
          <Plus className="h-5 w-5" />
          Agregar Tienda / Cliente
        </Button>

        {isLoading ? (
          <div className="text-center py-8 text-muted-foreground">Cargando...</div>
        ) : !tiendas?.length ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="rounded-full bg-muted p-4 mb-3">
              <Store className="h-10 w-10 text-muted-foreground" />
            </div>
            <p className="text-lg font-semibold text-foreground">Sin registros</p>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Tiendas Físicas */}
            {tiendasFisicas.length > 0 && (
              <div>
                <h2 className="text-sm font-bold text-primary uppercase tracking-wider mb-2 flex items-center gap-2">
                  <Store className="h-4 w-4" /> Tiendas Físicas (Consignación)
                </h2>
                <div className="space-y-2">
                  {tiendasFisicas.map((t) => (
                    <div key={t.id} className="rounded-xl border border-primary/20 bg-card p-4 shadow-sm">
                      <div className="flex items-center justify-between">
                        <h3 className="text-base font-semibold text-card-foreground">{t.nombre}</h3>
                        <Badge variant="outline" className="bg-primary/10 text-primary border-primary/30 text-xs">Tienda</Badge>
                      </div>
                      {t.contacto && <p className="text-sm text-muted-foreground mt-1">{t.contacto}</p>}
                      {t.direccion && <p className="text-xs text-muted-foreground">{t.direccion}</p>}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Clientes Externos */}
            {clientes.length > 0 && (
              <div>
                <h2 className="text-sm font-bold text-accent-foreground uppercase tracking-wider mb-2 flex items-center gap-2">
                  <User className="h-4 w-4" /> Clientes Externos
                </h2>
                <div className="space-y-2">
                  {clientes.map((t) => (
                    <div key={t.id} className="rounded-xl border border-border bg-card p-4 shadow-sm">
                      <div className="flex items-center justify-between">
                        <h3 className="text-base font-semibold text-card-foreground">{t.nombre}</h3>
                        <Badge variant="outline" className="text-xs">Cliente</Badge>
                      </div>
                      {t.contacto && <p className="text-sm text-muted-foreground mt-1">{t.contacto}</p>}
                      {t.direccion && <p className="text-xs text-muted-foreground">{t.direccion}</p>}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <Dialog open={showModal} onOpenChange={(o) => !o && setShowModal(false)}>
        <DialogContent className="max-w-md mx-4">
          <DialogHeader><DialogTitle className="text-xl">Nuevo Registro</DialogTitle></DialogHeader>
          <div className="space-y-4 mt-2">
            <div>
              <Label>Tipo *</Label>
              <Select value={tipo} onValueChange={setTipo}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="tienda">🏪 Tienda Física (Consignación)</SelectItem>
                  <SelectItem value="cliente">👤 Cliente Externo</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Nombre *</Label>
              <Input value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder="Nombre" />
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
              {insertMut.isPending ? 'Guardando...' : 'Registrar'}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
