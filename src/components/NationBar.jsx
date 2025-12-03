const NationBar = ({ nations, selectedNation, onSelect, onWheel, listRef }) => (
  <aside className="nationbar">
    <div className="sidebar__title">Nations</div>
    <div className="make-list" ref={listRef} onWheel={onWheel}>
      {nations.map((nation) => (
        <button
          key={nation}
          className={`make-pill ${nation === selectedNation ? 'is-active' : ''}`}
          onClick={() => onSelect(nation)}
        >
          <span>{nation}</span>
        </button>
      ))}
    </div>
  </aside>
)

export default NationBar
