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
import { useState } from 'react';
import { toast } from 'sonner';

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function NuevoHiloModal({ open, onClose }: Props) {
  const [material, setMaterial] = useState('');
  const [color, setColor] = useState('');
  const [lote, setLote] = useState('');
  const [titulo, setTitulo] = useState('');
  const [pesoKg, setPesoKg] = useState('');

  const handleSubmit = () => {
    if (!material || !color || !pesoKg) {
      toast.error('Completa todos los campos obligatorios');
      return;
    }
    // TODO: save to DB
    toast.success('Hilo registrado correctamente');
    onClose();
    resetForm();
  };

  const resetForm = () => {
    setMaterial('');
    setColor('');
    setLote('');
    setTitulo('');
    setPesoKg('');
  };

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-md mx-4">
        <DialogHeader>
          <DialogTitle className="text-xl">Ingresar Hilo Nuevo</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 mt-2">
          <div>
            <Label>Material *</Label>
            <Select value={material} onValueChange={setMaterial}>
              <SelectTrigger><SelectValue placeholder="Seleccionar" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="alpaca">Alpaca</SelectItem>
                <SelectItem value="algodon">Algodón</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Color *</Label>
            <Input value={color} onChange={(e) => setColor(e.target.value)} placeholder="Ej: Gris Plata" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label>Lote</Label>
              <Input value={lote} onChange={(e) => setLote(e.target.value)} placeholder="Ej: L-2025-03" />
            </div>
            <div>
              <Label>Título</Label>
              <Input value={titulo} onChange={(e) => setTitulo(e.target.value)} placeholder="Ej: 2/16" />
            </div>
          </div>
          <div>
            <Label>Peso Total (Kg) *</Label>
            <Input
              type="number"
              step="0.001"
              min="0"
              value={pesoKg}
              onChange={(e) => setPesoKg(e.target.value)}
              placeholder="0.000"
              className="text-xl font-mono font-bold"
            />
          </div>
          <Button onClick={handleSubmit} className="w-full text-base h-14 font-semibold">
            Registrar Hilo
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
