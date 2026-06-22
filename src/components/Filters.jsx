export default function Filters({ filters, setFilters, categories }) {
  function updateFilter(key, value) {
    setFilters((current) => ({ ...current, [key]: value }))
  }

  return (
    <section className="filters-card">
      <div className="input-group search-group">
        <label htmlFor="search">Buscar item</label>
        <input
          id="search"
          type="search"
          placeholder="Ex: arroz, leite, detergente..."
          value={filters.search}
          onChange={(event) => updateFilter('search', event.target.value)}
        />
      </div>

      <div className="input-group">
        <label htmlFor="categoryFilter">Categoria</label>
        <select
          id="categoryFilter"
          value={filters.category}
          onChange={(event) => updateFilter('category', event.target.value)}
        >
          <option value="todos">Todas</option>
          {categories.map((category) => (
            <option value={category} key={category}>{category}</option>
          ))}
        </select>
      </div>

      <div className="input-group">
        <label htmlFor="statusFilter">Status</label>
        <select
          id="statusFilter"
          value={filters.status}
          onChange={(event) => updateFilter('status', event.target.value)}
        >
          <option value="todos">Todos</option>
          <option value="normal">Normal</option>
          <option value="acabando">Acabando</option>
          <option value="vencendo">Vencendo</option>
          <option value="vencido">Vencido</option>
        </select>
      </div>
    </section>
  )
}
