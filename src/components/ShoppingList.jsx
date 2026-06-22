import EmptyState from './EmptyState'

export default function ShoppingList({ items, onRestock }) {
  return (
    <section className="panel shopping-panel">
      <div className="section-heading">
        <div>
          <span className="eyebrow">Automático</span>
          <h2>Lista de compras</h2>
        </div>
        <span className="counter-pill">{items.length} sugestão(ões)</span>
      </div>

      {!items.length ? (
        <EmptyState
          title="Nada para comprar agora"
          message="Itens abaixo ou iguais ao estoque mínimo aparecem automaticamente aqui."
        />
      ) : (
        <div className="shopping-list">
          {items.map((item) => {
            const suggestion = Math.max(Number(item.minimumStock) * 2 - Number(item.quantity), 1)

            return (
              <article className="shopping-item" key={item.id}>
                <div>
                  <h3>{item.name}</h3>
                  <p>Atual: {item.quantity} {item.unit} · mínimo: {item.minimumStock} {item.unit}</p>
                  <strong>Sugestão: comprar {suggestion} {item.unit}</strong>
                </div>
                <button type="button" className="secondary-button" onClick={() => onRestock(item.id)}>
                  Marcar como restocado
                </button>
              </article>
            )
          })}
        </div>
      )}
    </section>
  )
}
