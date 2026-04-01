import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { useState } from 'react';
import { toast } from 'sonner';

const TALLAS = ['XS', 'S', 'M', 'L', 'XL', 'ÚNICA'];
const CLIENTES = ['Kanatofs', 'Walisuma', 'Tienda Oxfam', 'Carla', 'Spiros'];

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function NuevoEncargoModal({ open, onClose }: Props) {
  const [artesana, setArtesana] = useState('');
  const [cliente, setCliente] = useState('');
  const [prenda, setPrenda] = useState('');
  const [talla, setTalla] = useState('');
  const [esMuestra, setEsMuestra] = useState(false);

  const handleSubmit = () => {
    if (!artesana || !cliente || !prenda || !talla) {
      toast.error('Completa todos los campos obligatorios');
      return;
    }
    toast.success('Encargo creado correctamente');
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-md mx-4">
        <DialogHeader>
          <DialogTitle className="text-xl">Nuevo Encargo</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 mt-2">
          <div>
            <Label>Artesana *</Label>
            <Input value={artesana} onChange={(e) => setArtesana(e.target.value)} placeholder="Nombre de la artesana" />
          </div>
          <div>
            <Label>Empresa / Cliente *</Label>
            <Select value={cliente} onValueChange={setCliente}>
              <SelectTrigger><SelectValue placeholder="Seleccionar cliente" /></SelectTrigger>
              <SelectContent>
                {CLIENTES.map((c) => (
                  <SelectItem key={c} value={c}>{c}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Prenda *</Label>
            <Input value={prenda} onChange={(e) => setPrenda(e.target.value)} placeholder="Ej: Chaleco, Poncho..." />
          </div>
          <div>
            <Label>Talla *</Label>
            <Select value={talla} onValueChange={setTalla}>
              <SelectTrigger><SelectValue placeholder="Seleccionar talla" /></SelectTrigger>
              <SelectContent>
                {TALLAS.map((t) => (
                  <SelectItem key={t} value={t}>{t}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-3 rounded-lg border border-border p-3">
            <Checkbox
              id="muestra"
              checked={esMuestra}
              onCheckedChange={(v) => setEsMuestra(v === true)}
            />
            <Label htmlFor="muestra" className="cursor-pointer text-base">
              Es una <strong>Muestra</strong> (prototipo)
            </Label>
          </div>
          <Button onClick={handleSubmit} className="w-full text-base h-14 font-semibold">
            Crear Encargo
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
