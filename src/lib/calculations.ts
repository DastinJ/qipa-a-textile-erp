import Big from 'big.js';

// Configure Big.js for 3 decimal places
Big.DP = 3;
Big.RM = Big.roundHalfUp;

const TARA_POR_CONO_KG = new Big('0.036');
const COSTO_POR_KG_BS = new Big('480');

export function calcularHiloFaltante(
  hiloDadoKg: number,
  pesoPrendaKg: number,
  pesoBalanzaFinalKg: number,
  conosFinales: number
): number {
  const dado = new Big(hiloDadoKg);
  const prenda = new Big(pesoPrendaKg);
  const balanza = new Big(pesoBalanzaFinalKg);
  const tara = TARA_POR_CONO_KG.times(conosFinales);
  const hiloDevueltoReal = balanza.minus(tara);
  const faltante = dado.minus(prenda.plus(hiloDevueltoReal));
  return parseFloat(faltante.toFixed(3));
}

export function calcularDeudaBS(faltanteKg: number): number {
  const deuda = new Big(faltanteKg).times(COSTO_POR_KG_BS);
  return parseFloat(deuda.toFixed(2));
}

export function calcularPorcentajeColor(pesoColor: number, pesoTotal: number): number {
  if (pesoTotal === 0) return 0;
  const pct = new Big(pesoColor).div(new Big(pesoTotal)).times(100);
  return parseFloat(pct.toFixed(2));
}

export function calcularBOM(
  fichaPorcentajes: { color: string; porcentaje: number }[],
  pesoUnitario: number,
  cantidad: number
): { color: string; kgNecesarios: number }[] {
  const pesoTotal = new Big(pesoUnitario).times(cantidad);
  return fichaPorcentajes.map((f) => ({
    color: f.color,
    kgNecesarios: parseFloat(pesoTotal.times(new Big(f.porcentaje).div(100)).toFixed(3)),
  }));
}

export function formatKg(value: number): string {
  return new Big(value).toFixed(3) + ' Kg';
}

export function formatBs(value: number): string {
  return new Big(value).toFixed(2) + ' Bs';
}
