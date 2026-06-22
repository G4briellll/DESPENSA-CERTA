import { useEffect, useMemo, useState } from 'react'
import Dashboard from './components/Dashboard'
import EmptyState from './components/EmptyState'
import Filters from './components/Filters'
import Header from './components/Header'
import ItemForm from './components/ItemForm'
import ItemList from './components/ItemList'
import ShoppingList from './components/ShoppingList'
import { getItemStatus } from './utils/dateUtils'

const STORAGE_KEY = 'despensacerta_items'

const categories = ['Alimentos', 'Bebidas', 'Limpeza', 'Higiene', 'Remédios', 'Pet', 'Outros']
const units = ['unidade', 'pacote', 'caixa', 'kg', 'g', 'L', 'ml']

const sampleItems = [
  {
    name: 'Arroz',
    category: 'Alimentos',
    quantity: 1,
    unit: 'pacote',
    minimumStock: 2,
    expirationDate: getFutureDate(120),
    notes: 'Comprar pacote de 5kg quando possível.',
  },
  {
    name: 'Feijão',
    category: 'Alimentos',
    quantity: 3,
    unit: 'pacote',
    minimumStock: 2,
    expirationDate: getFutureDate(90),
    notes: '',
  },
  {
    name: 'Leite',
    category: 'Bebidas',
    quantity: 2,
    unit: 'L',
    minimumStock: 3,
    expirationDate: getFutureDate(5),
    notes: 'Verificar validade antes de comprar caixa fechada.',
  },
  {
    name: 'Detergente',
    category: 'Limpeza',
    quantity: 1,
    unit: 'unidade',
    minimumStock: 2,
    expirationDate: '',
    notes: '',
  },
  {
    name: 'Papel higiênico',
    category: 'Higiene',
    quantity: 8,
    unit: 'unidade',
    minimumStock: 4,
    expirationDate: '',
    notes: 'Pacote com 12 costuma compensar mais.',
  },
  {
    name: 'Ração',
    category: 'Pet',
    quantity: 1,
    unit: 'pacote',
    minimumStock: 1,
    expirationDate: getFutureDate(30),
    notes: 'Separar compra do pet.',
  },
  {
    name: 'Dipirona',
    category: 'Remédios',
    quantity: 1,
    unit: 'caixa',
    minimumStock: 1,
    expirationDate: getFutureDate(-2),
    notes: 'Conferir com orientação médica antes de usar.',
  },
]

function getFutureDate(days) {
  const date = new Date()
  date.setDate(date.getDate() + days)
  return date.toISOString().slice(0, 10)
}

function createId() {
  if (crypto?.randomUUID) return crypto.randomUUID()
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`
}

function loadItems() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : []
  } catch {
    return []
  }
}

export default function App() {
  const [items, setItems] = useState(loadItems)
  const [editingItem, setEditingItem] = useState(null)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [filters, setFilters] = useState({
    search: '',
    category: 'todos',
    status: 'todos',
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  const stats = useMemo(() => {
    return items.reduce(
      (summary, item) => {
        const status = getItemStatus(item)
        summary.total += 1
        if (status === 'acabando') summary.lowStock += 1
        if (status === 'vencido') summary.expired += 1
        if (status === 'vencendo') summary.expiringSoon += 1
        if (Number(item.quantity) <= Number(item.minimumStock)) summary.shoppingList += 1
        return summary
      },
      { total: 0, lowStock: 0, expired: 0, expiringSoon: 0, shoppingList: 0 },
    )
  }, [items])

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const searchMatch = item.name.toLowerCase().includes(filters.search.toLowerCase())
      const categoryMatch = filters.category === 'todos' || item.category === filters.category
      const statusMatch = filters.status === 'todos' || getItemStatus(item) === filters.status
      return searchMatch && categoryMatch && statusMatch
    })
  }, [items, filters])

  const shoppingItems = useMemo(() => {
    return items.filter((item) => Number(item.quantity) <= Number(item.minimumStock))
  }, [items])

  function handleSaveItem(itemData) {
    if (editingItem) {
      setItems((current) => current.map((item) => (
        item.id === editingItem.id ? { ...item, ...itemData } : item
      )))
      setEditingItem(null)
    } else {
      setItems((current) => [
        {
          id: createId(),
          createdAt: new Date().toISOString(),
          ...itemData,
        },
        ...current,
      ])
    }

    setIsFormOpen(false)
  }

  function handleEditItem(item) {
    setEditingItem(item)
    setIsFormOpen(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function handleDeleteItem(id) {
    const shouldDelete = window.confirm('Deseja excluir este item da despensa?')
    if (!shouldDelete) return
    setItems((current) => current.filter((item) => item.id !== id))
  }

  function handleChangeQuantity(id, amount) {
    setItems((current) => current.map((item) => {
      if (item.id !== id) return item
      const newQuantity = Math.max(Number(item.quantity) + amount, 0)
      return { ...item, quantity: newQuantity, updatedAt: new Date().toISOString() }
    }))
  }

  function handleRestock(id) {
    setItems((current) => current.map((item) => {
      if (item.id !== id) return item
      const restockedQuantity = Math.max(Number(item.minimumStock) * 2, Number(item.quantity) + 1)
      return { ...item, quantity: restockedQuantity, updatedAt: new Date().toISOString() }
    }))
  }

  function handleAddSamples() {
    const itemsWithIds = sampleItems.map((item) => ({
      ...item,
      id: createId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }))

    setItems((current) => [...itemsWithIds, ...current])
  }

  function handleCancelForm() {
    setEditingItem(null)
    setIsFormOpen(false)
  }

  return (
    <main className="app-shell">
      <Header onNewItem={() => {
        setEditingItem(null)
        setIsFormOpen(true)
      }} />

      <Dashboard stats={stats} />

      <div className="quick-actions">
        <button type="button" className="secondary-button" onClick={handleAddSamples}>
          Adicionar dados de exemplo
        </button>
        <button
          type="button"
          className="ghost-button"
          onClick={() => setFilters({ search: '', category: 'todos', status: 'todos' })}
        >
          Limpar filtros
        </button>
      </div>

      {isFormOpen ? (
        <ItemForm
          categories={categories}
          units={units}
          editingItem={editingItem}
          onSave={handleSaveItem}
          onCancel={handleCancelForm}
        />
      ) : (
        <section className="panel intro-panel">
          <div>
            <span className="eyebrow">Comece rápido</span>
            <h2>Organize sua despensa em poucos minutos</h2>
            <p>Cadastre os produtos da casa, acompanhe o que está acabando e veja automaticamente o que precisa comprar.</p>
          </div>
          <button type="button" className="primary-button" onClick={() => setIsFormOpen(true)}>
            Cadastrar primeiro item
          </button>
        </section>
      )}

      <Filters filters={filters} setFilters={setFilters} categories={categories} />

      {items.length === 0 ? (
        <EmptyState
          title="Sua despensa ainda está vazia"
          message="Adicione dados de exemplo ou cadastre seu primeiro produto para começar a acompanhar estoque e validade."
          actionLabel="Adicionar dados de exemplo"
          onAction={handleAddSamples}
        />
      ) : (
        <div className="content-grid">
          <ItemList
            items={filteredItems}
            onEdit={handleEditItem}
            onDelete={handleDeleteItem}
            onChangeQuantity={handleChangeQuantity}
            onRestock={handleRestock}
            onCreateFirst={() => setIsFormOpen(true)}
          />
          <ShoppingList items={shoppingItems} onRestock={handleRestock} />
        </div>
      )}
    </main>
  )
}
