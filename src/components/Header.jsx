export default function Header({ onNewItem }) {
  return (
    <header className="app-header">
      <div>
        <span className="eyebrow">VidaCerta Suite</span>
        <h1>DespensaCerta</h1>
        <p>Controle o que você tem em casa, acompanhe validades e monte sua lista de compras sem complicação.</p>
      </div>

      <button className="primary-button" type="button" onClick={onNewItem}>
        + Novo item
      </button>
    </header>
  )
}
