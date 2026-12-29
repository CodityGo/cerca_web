const money = new Intl.NumberFormat('es-CO', { maximumFractionDigits: 0 })
const date = new Intl.DateTimeFormat('es-CO', {
  dateStyle: 'long',
  timeZone: 'America/Bogota',
})

export const formatMoney = (value: number): string => `$${money.format(value)}`
export const formatLongDate = (value: string): string =>
  date.format(new Date(value))
