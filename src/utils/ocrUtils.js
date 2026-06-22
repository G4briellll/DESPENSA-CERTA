function normalizeTwoDigitYear(year) {
  const number = Number(year)
  if (year.length === 4) return number
  return number >= 70 ? 1900 + number : 2000 + number
}

function toIsoDate(day, month, year) {
  const normalizedYear = normalizeTwoDigitYear(String(year))
  const normalizedMonth = Number(month)
  const normalizedDay = Number(day)

  if (normalizedMonth < 1 || normalizedMonth > 12) return null
  if (normalizedDay < 1 || normalizedDay > 31) return null

  const date = new Date(normalizedYear, normalizedMonth - 1, normalizedDay)

  if (
    date.getFullYear() !== normalizedYear ||
    date.getMonth() !== normalizedMonth - 1 ||
    date.getDate() !== normalizedDay
  ) {
    return null
  }

  return `${normalizedYear}-${String(normalizedMonth).padStart(2, '0')}-${String(normalizedDay).padStart(2, '0')}`
}

export function extractExpirationDate(text) {
  if (!text) return null

  const cleanText = text
    .toUpperCase()
    .replace(/\s+/g, ' ')
    .replace(/O/g, '0')

  const priorityPatterns = [
    /(?:VAL|VALIDADE|VENC|VENCIMENTO|EXP)[\s.:\-]*([0-3]?\d)[\/\-.]([0-1]?\d)[\/\-.]((?:20)?\d{2})/i,
    /(?:VAL|VALIDADE|VENC|VENCIMENTO|EXP)[\s.:\-]*((?:20)\d{2})[\/\-.]([0-1]?\d)[\/\-.]([0-3]?\d)/i,
  ]

  for (const pattern of priorityPatterns) {
    const match = cleanText.match(pattern)
    if (!match) continue

    if (match[1].length === 4) {
      const [, year, month, day] = match
      const iso = toIsoDate(day, month, year)
      if (iso) return iso
    } else {
      const [, day, month, year] = match
      const iso = toIsoDate(day, month, year)
      if (iso) return iso
    }
  }

  const commonPatterns = [
    /\b([0-3]?\d)[\/\-.]([0-1]?\d)[\/\-.]((?:20)?\d{2})\b/g,
    /\b((?:20)\d{2})[\/\-.]([0-1]?\d)[\/\-.]([0-3]?\d)\b/g,
  ]

  for (const pattern of commonPatterns) {
    let match
    while ((match = pattern.exec(cleanText)) !== null) {
      if (match[1].length === 4) {
        const [, year, month, day] = match
        const iso = toIsoDate(day, month, year)
        if (iso) return iso
      } else {
        const [, day, month, year] = match
        const iso = toIsoDate(day, month, year)
        if (iso) return iso
      }
    }
  }

  return null
}
