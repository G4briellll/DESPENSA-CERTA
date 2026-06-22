export function formatDateToInput(date) {
  if (!date) return ''
  const parsed = new Date(date)
  if (Number.isNaN(parsed.getTime())) return ''
  return parsed.toISOString().slice(0, 10)
}

export function formatDateBR(date) {
  if (!date) return 'Sem validade'
  const parsed = new Date(`${date}T00:00:00`)
  if (Number.isNaN(parsed.getTime())) return 'Data inválida'
  return parsed.toLocaleDateString('pt-BR')
}

export function getDaysUntil(date) {
  if (!date) return null
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const target = new Date(`${date}T00:00:00`)
  target.setHours(0, 0, 0, 0)

  if (Number.isNaN(target.getTime())) return null
  return Math.ceil((target - today) / (1000 * 60 * 60 * 24))
}

export function getItemStatus(item) {
  const daysUntil = getDaysUntil(item.expirationDate)

  if (daysUntil !== null && daysUntil < 0) return 'vencido'
  if (daysUntil !== null && daysUntil <= 7) return 'vencendo'
  if (Number(item.quantity) <= Number(item.minimumStock)) return 'acabando'
  return 'normal'
}

export function getStatusLabel(status) {
  const labels = {
    normal: 'Normal',
    acabando: 'Acabando',
    vencendo: 'Vencendo',
    vencido: 'Vencido',
  }

  return labels[status] || 'Normal'
}

export function getExpirationMessage(item) {
  const daysUntil = getDaysUntil(item.expirationDate)

  if (!item.expirationDate) return 'Sem data de validade'
  if (daysUntil === null) return 'Validade inválida'
  if (daysUntil < 0) return `Venceu há ${Math.abs(daysUntil)} dia(s)`
  if (daysUntil === 0) return 'Vence hoje'
  if (daysUntil === 1) return 'Vence amanhã'
  return `Vence em ${daysUntil} dias`
}
