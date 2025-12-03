export const getColumnForYear = (year, eraTicks) => {
  const idx = eraTicks.findIndex((tick) => year < tick)
  if (idx === -1) return eraTicks.length
  return Math.max(1, idx)
}

export const getSpanForRange = (from, to, eraTicks) => {
  const start = getColumnForYear(from, eraTicks)
  const end = getColumnForYear(to, eraTicks)
  return Math.max(1, end - start + 1)
}
