const numberFormatter = new Intl.NumberFormat("hu-HU");

export function formatNumber(value: number): string {
  return numberFormatter.format(value);
}

export function formatHuf(value: number): string {
  return `${formatNumber(value)} Ft`;
}

export function formatM2(value: number): string {
  return `${formatNumber(value)} m²`;
}
