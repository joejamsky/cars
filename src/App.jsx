import { useEffect, useMemo, useRef, useState } from 'react'
import './App.css'
import { brandCatalog } from './data/brandCatalog'
import { parseBrandCsv } from './utils/parseCsv'
import { eraTicks, sizeOrder } from './constants'
import NationBar from './components/NationBar'
import MakerBar from './components/MakerBar'
import TimelineGrid from './components/TimelineGrid'

const csvFiles = import.meta.glob('./data/**/*.csv', {
  eager: true,
  query: '?raw',
  import: 'default',
})

const getColumnForYear = (year) => {
  const idx = eraTicks.findIndex((tick) => year < tick)
  if (idx === -1) return eraTicks.length
  return Math.max(1, idx)
}

const getSpanForRange = (from, to) => {
  const start = getColumnForYear(from)
  const end = getColumnForYear(to)
  return Math.max(1, end - start + 1)
}

function App() {
  const nations = useMemo(
    () => Array.from(new Set(brandCatalog.map((b) => b.country))),
    [],
  )
  const [selectedNation, setSelectedNation] = useState(nations[0])
  const [selectedBrandSlug, setSelectedBrandSlug] = useState(
    brandCatalog.find((b) => b.country === nations[0])?.slug || brandCatalog[0].slug,
  )
  const [selectedModel, setSelectedModel] = useState(null)
  const [isInterior, setIsInterior] = useState(false)
  const [selectedColor, setSelectedColor] = useState(null)
  const [viewMode, setViewMode] = useState('timeline')
  const [brandModels] = useState(() => {
    const parsed = {}
    Object.entries(csvFiles).forEach(([path, text]) => {
      const match = path.match(/data\/.+\/([a-z0-9-]+)_models.*\.csv$/i)
      if (!match) return
      const slug = match[1]
      parsed[slug] = parseBrandCsv(text)
    })
    console.log('Parsed brand models from CSV:', parsed)
    return parsed
  })
  const timelineRef = useRef(null)
  const makerListRef = useRef(null)
  const nationListRef = useRef(null)

  const filteredBrands = useMemo(
    () => brandCatalog.filter((b) => b.country === selectedNation),
    [selectedNation],
  )

  const selectedBrand = useMemo(
    () => filteredBrands.find((b) => b.slug === selectedBrandSlug),
    [filteredBrands, selectedBrandSlug],
  )

  const modelsForBrand = brandModels[selectedBrandSlug] || []

  useEffect(() => {
    const first = modelsForBrand?.[0] || null
    setSelectedModel(first)
    setSelectedColor(first?.colors?.[0] || null)
    setViewMode('timeline')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedBrandSlug, modelsForBrand])

  const sizeSections = useMemo(() => {
    const makeSizes = new Set(modelsForBrand.map((m) => (m.size || '').toLowerCase()))
    return sizeOrder
      .filter((size) => makeSizes.has(size))
      .map((size) => ({
        size,
        label: size
          .split(' ')
          .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
          .join(' '),
        models: modelsForBrand
          .filter((m) => (m.size || '').toLowerCase() === size)
          .sort((a, b) => a.from - b.from),
        grouped: Object.values(
          modelsForBrand
            .filter((m) => (m.size || '').toLowerCase() === size)
            .reduce((acc, model) => {
              const key = model.name
              if (!acc[key]) {
                acc[key] = {
                  name: model.name,
                  type: model.type,
                  size: model.size,
                  generations: [],
                }
              }
              acc[key].generations.push(model)
              return acc
            }, {}),
        ).map((group) => ({
          ...group,
          generations: group.generations.sort((a, b) => a.from - b.from),
        })),
      }))
  }, [modelsForBrand])

  const handleSelectMake = (slug) => {
    setSelectedBrandSlug(slug)
  }

  const handleSelectNation = (nation) => {
    setSelectedNation(nation)
    const first = brandCatalog.find((b) => b.country === nation)
    if (first) {
      setSelectedBrandSlug(first.slug)
    }
  }

  const handleSelectModel = (model) => {
    setSelectedModel(model)
    setIsInterior(false)
    setSelectedColor(model?.colors?.[0] || null)
    setViewMode('preview')
  }

  const handleWheel = (event) => {
    if (!timelineRef.current) return
    if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
      event.preventDefault()
      timelineRef.current.scrollLeft += event.deltaY
    }
  }

  const handleMakeWheel = (event) => {
    if (Math.abs(event.deltaY) < Math.abs(event.deltaX)) return
    event.preventDefault()
    const dir = event.deltaY > 0 ? 1 : -1
    const idx = filteredBrands.findIndex((m) => m.slug === selectedBrandSlug)
    const nextIdx = Math.min(Math.max(idx + dir, 0), filteredBrands.length - 1)
    if (nextIdx !== idx) {
      handleSelectMake(filteredBrands[nextIdx].slug)
      const buttons = makerListRef.current?.querySelectorAll('.make-pill')
      const target = buttons?.[nextIdx]
      target?.scrollIntoView({ block: 'center' })
    }
  }

  const handleNationWheel = (event) => {
    if (Math.abs(event.deltaY) < Math.abs(event.deltaX)) return
    event.preventDefault()
    const dir = event.deltaY > 0 ? 1 : -1
    const idx = nations.findIndex((n) => n === selectedNation)
    const nextIdx = Math.min(Math.max(idx + dir, 0), nations.length - 1)
    if (nextIdx !== idx) {
      handleSelectNation(nations[nextIdx])
      const buttons = nationListRef.current?.querySelectorAll('.make-pill')
      const target = buttons?.[nextIdx]
      target?.scrollIntoView({ block: 'center' })
    }
  }

  return (
    <div className="page">
      <NationBar
        nations={nations}
        selectedNation={selectedNation}
        onSelect={handleSelectNation}
        onWheel={handleNationWheel}
        listRef={nationListRef}
      />

      <MakerBar
        makers={filteredBrands}
        selectedMakerSlug={selectedBrandSlug}
        onSelect={handleSelectMake}
        onWheel={handleMakeWheel}
        listRef={makerListRef}
      />

      <main className="content">
        <div className="content__body">
          {viewMode === 'timeline' ? (
            <TimelineGrid
              timelineRef={timelineRef}
              onWheel={handleWheel}
              sizeSections={sizeSections}
              eraTicks={eraTicks}
              selectedModel={selectedModel}
              onSelectModel={handleSelectModel}
            />
          ) : (
            <section className="preview-page">
              <div className="preview-page__bar">
                <button className="ghost-btn" onClick={() => setViewMode('timeline')}>
                  ← Back to timeline
                </button>
                <div>
                  <p className="eyebrow">Previewing</p>
                  <h2>
                    {selectedBrand?.name} {selectedModel?.name}
                  </h2>
                </div>
              </div>
              <div className="detail__card">
                <div className="detail__header">
                  <div>
                    <p className="eyebrow">Preview</p>
                    <h2>
                      {selectedBrand?.name} {selectedModel?.name}
                    </h2>
                    <p className="subtitle">
                      {selectedModel?.from} – {selectedModel?.to} |{' '}
                      {selectedModel?.type}
                    </p>
                  </div>
                  <div className="toggle-group">
                    <button
                      className={!isInterior ? 'is-active' : ''}
                      onClick={() => setIsInterior(false)}
                    >
                      Exterior
                    </button>
                    <button
                      className={isInterior ? 'is-active' : ''}
                      onClick={() => setIsInterior(true)}
                    >
                      Interior
                    </button>
                  </div>
                </div>
                <div className="preview">
                  <div className="scene">
                    <div
                      className={`car-cube ${isInterior ? 'interior' : ''}`}
                      style={{
                        backgroundColor: selectedColor || '#888',
                      }}
                    >
                      <div className="cube-face cube-front" />
                      <div className="cube-face cube-back" />
                      <div className="cube-face cube-left" />
                      <div className="cube-face cube-right" />
                      <div className="cube-face cube-top" />
                      <div className="cube-face cube-bottom" />
                    </div>
                  </div>
                  <div className="palette">
                    <p className="eyebrow">Color palette</p>
                    <div className="swatches">
                      {(selectedModel?.colors || []).map((color) => (
                        <button
                          key={color}
                          className={`swatch ${
                            selectedColor === color ? 'is-active' : ''
                          }`}
                          style={{ background: color }}
                          onClick={() => setSelectedColor(color)}
                        />
                      ))}
                    </div>
                    <p className="hint">
                      Historically popular hues for this model
                    </p>
                  </div>
                </div>
              </div>

              <div className="detail__card upgrades">
                <p className="eyebrow">Upgrades & features</p>
                <div className="upgrade-grid">
                  <div>
                    <h4>Engines</h4>
                    <ul>
                      {(selectedModel?.upgrades?.engines || []).map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4>Transmissions</h4>
                    <ul>
                      {(selectedModel?.upgrades?.transmissions || []).map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4>Features</h4>
                    <ul>
                      {(selectedModel?.upgrades?.features || []).map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </section>
          )}
        </div>
      </main>
    </div>
  )
}

export default App
