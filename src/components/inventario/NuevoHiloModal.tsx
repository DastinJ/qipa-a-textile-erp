import {
  Dialog, DialogContent, DialogHeader, DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select';
import { useState } from 'react';
import { toast } from 'sonner';
import { useInsertHilo } from '@/hooks/useSupabaseQuery';

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function NuevoHiloModal({ open, onClose }: Props) {
  const insertHilo = useInsertHilo();
  const [codigo, setCodigo] = useState('');
  const [material, setMaterial] = useState('');
  const [color, setColor] = useState('');
  const [lote, setLote] = useState('');
  const [titulo, setTitulo] = useState('');
  const [pesoKg, setPesoKg] = useState('');
  const [empresaOrigen, setEmpresaOrigen] = useState('');
  const [precioKgBs, setPrecioKgBs] = useState('420');

  const handleSubmit = () => {
    if (!codigo || !material || !color || !pesoKg || !empresaOrigen) {
      toast.error('Completa todos los campos obligatorios');
      return;
    }
    const peso = parseFloat(pesoKg);
    if (isNaN(peso) || peso <= 0) {
      toast.error('El peso debe ser mayor a 0');
      return;
    }
    insertHilo.mutate(
      {
        codigo: codigo.trim(),
        material,
        color: color.trim(),
        lote: lote.trim() || undefined,
        titulo: titulo.trim() || undefined,
        peso_total_kg: peso,
        peso_disponible_kg: peso,
        empresa_origen: empresaOrigen.trim(),
        precio_kg_bs: precioKgBs ? parseFloat(precioKgBs) : undefined,
      },
      {
        onSuccess: () => {
          onClose();
          setCodigo(''); setMaterial(''); setColor(''); setLote(''); setTitulo(''); setPesoKg('');
          setEmpresaOrigen(''); setPrecioKgBs('420');
        },
      }
    );
  };

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-md mx-4">
        <DialogHeader>
          <DialogTitle className="text-xl">Ingresar Hilo Nuevo</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 mt-2">
          <div>
            <Label>Código *</Label>
            <Input
              value={codigo}
              onChange={(e) => setCodigo(e.target.value)}
              placeholder="Ej: 8100"
              className="font-mono font-bold text-lg"
            />
          </div>
          <div>
            <Label>Empresa de Origen *</Label>
            <Select value={empresaOrigen} onValueChange={setEmpresaOrigen}>
              <SelectTrigger><SelectValue placeholder="Seleccionar empresa" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="YACANA">YACANA</SelectItem>
                <SelectItem value="COPROCA">COPROCA</SelectItem>
                <SelectItem value="ALTIFIVER">ALTIFIVER</SelectItem>
                <SelectItem value="YOLANDA">YOLANDA</SelectItem>
                <SelectItem value="CARLA">CARLA</SelectItem>
                <SelectItem value="Otro">Otro</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Material *</Label>
            <Select value={material} onValueChange={setMaterial}>
              <SelectTrigger><SelectValue placeholder="Seleccionar" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="Alpaca">Alpaca</SelectItem>
                <SelectItem value="Algodón 100%">Algodón 100%</SelectItem>
                <SelectItem value="Algodón Pima">Algodón Pima</SelectItem>
                <SelectItem value="Bucle">Bucle</SelectItem>
                <SelectItem value="Otro">Otro</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Color *</Label>
            <Input value={color} onChange={(e) => setColor(e.target.value)} placeholder="Ej: Azul Petroleo" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label>Lote</Label>
              <Input value={lote} onChange={(e) => setLote(e.target.value)} placeholder="Ej: A" />
            </div>
            <div>
              <Label>Título</Label>
              <Input value={titulo} onChange={(e) => setTitulo(e.target.value)} placeholder="Ej: 2/16" />
            </div>
          </div>
          <div>
            <Label>Peso Total (Kg) *</Label>
            <Input
              type="number" step="0.001" min="0"
              value={pesoKg}
              onChange={(e) => setPesoKg(e.target.value)}
              placeholder="0.000"
              className="text-xl font-mono font-bold"
            />
          </div>
          <div>
            <Label>Precio por Kg (Bs)</Label>
            <Input
              type="number" step="0.01" min="0"
              value={precioKgBs}
              onChange={(e) => setPrecioKgBs(e.target.value)}
              placeholder="420.00"
              className="font-mono"
            />
          </div>
          <Button
            onClick={handleSubmit}
            disabled={insertHilo.isPending}
            className="w-full text-base h-14 font-semibold"
          >
            {insertHilo.isPending ? 'Guardando...' : 'Registrar Hilo'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
