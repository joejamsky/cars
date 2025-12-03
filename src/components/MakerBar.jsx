const MakerBar = ({ makers, selectedMakerSlug, onSelect, onWheel, listRef }) => (
  <aside className="sidebar">
    <div className="sidebar__title">Car Makers</div>
    <div className="make-list" ref={listRef} onWheel={onWheel}>
      {makers.map((make) => (
        <button
          key={make.slug}
          className={`make-pill ${make.slug === selectedMakerSlug ? 'is-active' : ''}`}
          onClick={() => onSelect(make.slug)}
        >
          <span className="pill-logo">{make.logo}</span>
          <span>{make.name}</span>
        </button>
      ))}
    </div>
  </aside>
)

export default MakerBar
