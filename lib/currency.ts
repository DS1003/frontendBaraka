export function formatCurrency(value: number | string | null | undefined) {
  const num = typeof value === 'string' ? Number(value) : Number(value ?? 0)
  try {
    return new Intl.NumberFormat('fr-SN', { style: 'currency', currency: 'XOF', maximumFractionDigits: 0 }).format(num)
  } catch (e) {
    return `${num.toLocaleString()} XOF`
  }
}
