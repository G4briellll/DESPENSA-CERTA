import { formatDateBR, getExpirationMessage, getItemStatus, getStatusLabel } from '../utils/dateUtils'
import EmptyState from './EmptyState'

export default function ItemList({ items, onEdit, onDelete, onChangeQuantity, onRestock, onCreateFirst }) {
  if (!items.length) {
    return (
      <section className="panel">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Despensa</span>
            <h2>Itens cadastrados</h2>
          </div>
        </div>
        <EmptyState
          title="Nenhum item encontrado"
          message="Cadastre um item ou ajuste os filtros para visualizar sua despensa."
          actionLabel="Cadastrar item"
          onAction={onCreateFirst}
        />
      </section>
    )
  }

  return (
    <section className="panel">
      <div className="section-heading">
        <div>
          <span className="eyebrow">Despensa</span>
          <h2>Itens cadastrados</h2>
        </div>
        <span className="counter-pill">{items.length} item(ns)</span>
      </div>

      <div className="items-grid">
        {items.map((item) => {
          const status = getItemStatus(item)

          return (
            <article className={`item-card status-${status}`} key={item.id}>
              <div className="item-card-header">
                <div>
                  <span className="category-pill">{item.category}</span>
                  <h3>{item.name}</h3>
                </div>
                <span className={`status-badge ${status}`}>{getStatusLabel(status)}</span>
              </div>

              <div className="item-info-grid">
                <div>
                  <span>Quantidade</span>
                  <strong>{item.quantity} {item.unit}</strong>
                </div>
                <div>
                  <span>Estoque mínimo</span>
                  <strong>{item.minimumStock} {item.unit}</strong>
                </div>
                <div>
                  <span>Validade</span>
                  <strong>{formatDateBR(item.expirationDate)}</strong>
                </div>
                <div>
                  <span>Situação</span>
                  <strong>{getExpirationMessage(item)}</strong>
                </div>
              </div>

              {item.notes && <p className="item-notes">{item.notes}</p>}

              <div className="quantity-actions">
                <button type="button" onClick={() => onChangeQuantity(item.id, -1)}>-1</button>
                <button type="button" onClick={() => onChangeQuantity(item.id, 1)}>+1</button>
                <button type="button" onClick={() => onRestock(item.id)}>Restocar</button>
              </div>

              <div className="card-actions">
                <button type="button" className="ghost-button" onClick={() => onEdit(item)}>Editar</button>
                <button type="button" className="danger-button" onClick={() => onDelete(item.id)}>Excluir</button>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
