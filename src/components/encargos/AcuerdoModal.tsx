import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
} from '@/components/ui/alert-dialog';
import { formatKg } from '@/lib/calculations';

interface Props {
  open: boolean;
  pesoKg: number;
  onAccept: () => void;
  onCancel: () => void;
}

export default function AcuerdoModal({ open, pesoKg, onAccept, onCancel }: Props) {
  return (
    <AlertDialog open={open}>
      <AlertDialogContent className="max-w-sm mx-4">
        <AlertDialogHeader>
          <AlertDialogTitle className="text-2xl text-center leading-relaxed">
            ¿La artesana está de acuerdo con el hilo entregado?
          </AlertDialogTitle>
          <AlertDialogDescription className="text-center space-y-3 pt-4">
            <span className="block text-4xl font-bold text-foreground font-mono">
              {formatKg(pesoKg)}
            </span>
            <span className="block text-base text-muted-foreground">
              Peso total a entregar
            </span>
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="flex-col gap-2 sm:flex-col pt-4">
          <AlertDialogAction
            onClick={onAccept}
            className="w-full h-14 text-lg font-bold bg-success hover:bg-success/90 text-success-foreground"
          >
            Sí, Acepto
          </AlertDialogAction>
          <AlertDialogCancel
            onClick={onCancel}
            className="w-full h-14 text-lg font-semibold"
          >
            Cancelar
          </AlertDialogCancel>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
