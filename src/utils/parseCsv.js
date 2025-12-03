// Flexible CSV parser to accommodate different headers.
// Recognizes either:
// - canonical headers: name,from,to,type,size,colors,engines,transmissions,features
// - OEM headers like: Brand,Model,Generation_Name,Vehicle_Class,Production_Start_Year_US,Production_End_Year_US
// List fields (colors/engines/transmissions/features) can use | or ; separators.

const splitList = (val = '') =>
  val
    .split(/[|;]/)
    .map((s) => s.trim())
    .filter(Boolean)

const fallbackPalette = ['#dfe3e8', '#0f1115', '#1f4f7a', '#7b5c3c']

export function parseBrandCsv(text) {
  const lines = text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean)

  if (!lines.length) return []

  const header = lines.shift().split(',').map((h) => h.trim().toLowerCase())
  const colIndex = (matchers) => {
    const keys = Array.isArray(matchers) ? matchers : [matchers]
    return header.findIndex((h) => keys.includes(h))
  }

  const idx = {
    name: colIndex(['name', 'model']),
    generation: colIndex(['generation', 'generation_name', 'gen', 'generation_name_us']),
    from: colIndex(['from', 'production_start_year_us', 'start_year', 'year_start']),
    to: colIndex(['to', 'production_end_year_us', 'end_year', 'year_end']),
    type: colIndex(['type', 'generation_name', 'generation']),
    size: colIndex(['size', 'vehicle_class', 'class']),
    colors: colIndex('colors'),
    engines: colIndex(['engines', 'powertrain']),
    transmissions: colIndex(['transmissions', 'transmission']),
    features: colIndex(['features', 'notes']),
  }

  return lines.map((line) => {
    const cols = line.split(',').map((c) => c.trim())
    const name = idx.name >= 0 ? cols[idx.name] : 'Unknown'
    const generation =
      idx.generation >= 0 ? cols[idx.generation] : (idx.type >= 0 ? cols[idx.type] : '')
    const from = idx.from >= 0 ? Number(cols[idx.from]) || 0 : 0
    const to = idx.to >= 0 ? Number(cols[idx.to]) || 0 : 0
    const type = idx.type >= 0 ? cols[idx.type] : ''
    const size = (idx.size >= 0 ? cols[idx.size] : '').toLowerCase()
    const colors = idx.colors >= 0 ? splitList(cols[idx.colors]) : fallbackPalette
    const engines = idx.engines >= 0 ? splitList(cols[idx.engines]) : []
    const transmissions =
      idx.transmissions >= 0 ? splitList(cols[idx.transmissions]) : []
    const features = idx.features >= 0 ? splitList(cols[idx.features]) : []

    return {
      name: name || 'Unknown',
      generation,
      from,
      to,
      type,
      size,
      colors: colors.length ? colors : fallbackPalette,
      upgrades: {
        engines,
        transmissions,
        features,
      },
    }
  })
}
