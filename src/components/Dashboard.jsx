export default function Dashboard({ stats }) {
  const cards = [
    { label: 'Itens cadastrados', value: stats.total, description: 'Produtos na despensa' },
    { label: 'Acabando', value: stats.lowStock, description: 'Quantidade baixa' },
    { label: 'Vencidos', value: stats.expired, description: 'Precisam de atenção' },
    { label: 'Vencem em 7 dias', value: stats.expiringSoon, description: 'Consuma em breve' },
    { label: 'Lista de compras', value: stats.shoppingList, description: 'Sugestões automáticas' },
  ]

  return (
    <section className="dashboard-grid" aria-label="Resumo da despensa">
      {cards.map((card) => (
        <article className="dashboard-card" key={card.label}>
          <p>{card.label}</p>
          <strong>{card.value}</strong>
          <span>{card.description}</span>
        </article>
      ))}
    </section>
  )
}
