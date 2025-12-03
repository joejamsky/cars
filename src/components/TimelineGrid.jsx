import { getColumnForYear, getSpanForRange } from '../utils/timelineMath'

const TimelineGrid = ({
  timelineRef,
  onWheel,
  sizeSections,
  eraTicks,
  selectedModel,
  onSelectModel,
}) => (
  <div className="timeline" ref={timelineRef} onWheel={onWheel}>
    <div
      className="timeline__grid"
      style={{
        gridTemplateColumns: `140px repeat(${eraTicks.length}, minmax(180px, 1fr))`,
      }}
    >
      <div className="tick-spacer" />
      {eraTicks.map((era) => (
        <div key={era} className="tick">
          {era}
        </div>
      ))}

      {sizeSections.map((section, rowIdx) => (
        <div key={section.size} className="grid-row">
          <div
            className="size-label"
            style={{ gridColumn: '1', gridRow: rowIdx + 2 }}
          >
            {section.label}
          </div>
          <div
            className="size-row"
            style={{
              gridColumn: `2 / span ${eraTicks.length}`,
              gridRow: rowIdx + 2,
              gridTemplateColumns: `repeat(${eraTicks.length}, minmax(180px, 1fr))`,
            }}
          >
            {section.grouped.map((group, groupIdx) => (
              <div
                key={group.name}
                className="model-group"
                style={{ gridRow: groupIdx + 1, gridColumn: '1 / -1' }}
              >
                <div className="model-group__title">{group.name}</div>
                <div
                  className="model-group__line"
                  style={{
                    gridTemplateColumns: `repeat(${eraTicks.length}, minmax(180px, 1fr))`,
                  }}
                >
                  {group.generations.map((model) => {
                    const start = getColumnForYear(model.from, eraTicks)
                    const span = getSpanForRange(model.from, model.to, eraTicks)
                    const isActive = selectedModel?.name === model.name
                    return (
                      <button
                        key={`${group.name}-${model.from}-${model.to}-${model.generation || ''}`}
                        className={`car-node ${isActive ? 'is-active' : ''}`}
                        style={{
                          gridColumn: `${start} / span ${span}`,
                        }}
                        onClick={() => onSelectModel(model)}
                      >
                        <div className="car-node__meta">
                          <span className="node-years">
                            {model.from} – {model.to}
                          </span>
                          <span className="node-type">
                            {model.generation || model.type}
                          </span>
                        </div>
                        <div className="car-node__name">{model.name}</div>
                        <div className="node-tags">
                          <span className="pill">{model.size}</span>
                          <span className="pill soft">branches →</span>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  </div>
)

export default TimelineGrid
