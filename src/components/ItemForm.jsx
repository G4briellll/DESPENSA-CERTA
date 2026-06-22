import { useEffect, useMemo, useState } from 'react'
import { createWorker } from 'tesseract.js'
import { extractExpirationDate } from '../utils/ocrUtils'

const initialForm = {
  name: '',
  category: 'Alimentos',
  quantity: 1,
  unit: 'unidade',
  minimumStock: 1,
  expirationDate: '',
  notes: '',
}

export default function ItemForm({ categories, units, editingItem, onSave, onCancel }) {
  const [formData, setFormData] = useState(initialForm)
  const [imagePreview, setImagePreview] = useState('')
  const [ocrStatus, setOcrStatus] = useState('idle')
  const [ocrMessage, setOcrMessage] = useState('')
  const [extractedText, setExtractedText] = useState('')

  const isEditing = Boolean(editingItem)

  useEffect(() => {
    if (editingItem) {
      setFormData({
        name: editingItem.name,
        category: editingItem.category,
        quantity: editingItem.quantity,
        unit: editingItem.unit,
        minimumStock: editingItem.minimumStock,
        expirationDate: editingItem.expirationDate || '',
        notes: editingItem.notes || '',
      })
    } else {
      setFormData(initialForm)
    }

    setImagePreview('')
    setOcrStatus('idle')
    setOcrMessage('')
    setExtractedText('')
  }, [editingItem])

  const canSave = useMemo(() => {
    return formData.name.trim() && Number(formData.quantity) >= 0 && Number(formData.minimumStock) >= 0
  }, [formData])

  function updateField(field, value) {
    setFormData((current) => ({ ...current, [field]: value }))
  }

  async function handleImageChange(event) {
    const file = event.target.files?.[0]
    if (!file) return

    const previewUrl = URL.createObjectURL(file)
    setImagePreview(previewUrl)
    setOcrStatus('loading')
    setOcrMessage('Lendo validade pela imagem... isso pode levar alguns segundos.')
    setExtractedText('')

    let worker

    try {
      worker = await createWorker('por')
      const result = await worker.recognize(file)
      const text = result?.data?.text || ''
      const date = extractExpirationDate(text)

      setExtractedText(text.trim())

      if (date) {
        updateField('expirationDate', date)
        setOcrStatus('success')
        setOcrMessage('Encontrei uma possível validade. Confira se a data está correta antes de salvar.')
      } else {
        setOcrStatus('error')
        setOcrMessage('Não consegui identificar a validade. Você ainda pode digitar a data manualmente.')
      }
    } catch (error) {
      console.error(error)
      setOcrStatus('error')
      setOcrMessage('Não foi possível ler a imagem. Tente uma foto mais nítida ou digite manualmente.')
    } finally {
      if (worker) await worker.terminate()
    }
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (!canSave) return

    onSave({
      ...formData,
      name: formData.name.trim(),
      quantity: Number(formData.quantity),
      minimumStock: Number(formData.minimumStock),
      updatedAt: new Date().toISOString(),
    })

    if (!isEditing) setFormData(initialForm)
    setImagePreview('')
    setOcrStatus('idle')
    setOcrMessage('')
    setExtractedText('')
  }

  return (
    <section className="panel form-panel">
      <div className="section-heading">
        <div>
          <span className="eyebrow">Cadastro</span>
          <h2>{isEditing ? 'Editar item' : 'Novo item'}</h2>
        </div>
        {isEditing && (
          <button type="button" className="ghost-button" onClick={onCancel}>
            Cancelar edição
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="item-form">
        <div className="form-grid">
          <div className="input-group wide">
            <label htmlFor="name">Nome do item</label>
            <input
              id="name"
              type="text"
              placeholder="Ex: Arroz, leite, detergente..."
              value={formData.name}
              onChange={(event) => updateField('name', event.target.value)}
            />
          </div>

          <div className="input-group">
            <label htmlFor="category">Categoria</label>
            <select id="category" value={formData.category} onChange={(event) => updateField('category', event.target.value)}>
              {categories.map((category) => (
                <option value={category} key={category}>{category}</option>
              ))}
            </select>
          </div>

          <div className="input-group">
            <label htmlFor="quantity">Quantidade atual</label>
            <input
              id="quantity"
              type="number"
              min="0"
              step="0.1"
              value={formData.quantity}
              onChange={(event) => updateField('quantity', event.target.value)}
            />
          </div>

          <div className="input-group">
            <label htmlFor="unit">Unidade</label>
            <select id="unit" value={formData.unit} onChange={(event) => updateField('unit', event.target.value)}>
              {units.map((unit) => (
                <option value={unit} key={unit}>{unit}</option>
              ))}
            </select>
          </div>

          <div className="input-group">
            <label htmlFor="minimumStock">Estoque mínimo</label>
            <input
              id="minimumStock"
              type="number"
              min="0"
              step="0.1"
              value={formData.minimumStock}
              onChange={(event) => updateField('minimumStock', event.target.value)}
            />
          </div>

          <div className="input-group">
            <label htmlFor="expirationDate">Data de validade</label>
            <input
              id="expirationDate"
              type="date"
              value={formData.expirationDate}
              onChange={(event) => updateField('expirationDate', event.target.value)}
            />
          </div>

          <div className="input-group wide">
            <label htmlFor="notes">Observações</label>
            <textarea
              id="notes"
              rows="3"
              placeholder="Ex: guardar na geladeira, comprar marca específica..."
              value={formData.notes}
              onChange={(event) => updateField('notes', event.target.value)}
            />
          </div>
        </div>

        <div className="ocr-box">
          <div>
            <h3>Ler validade pela câmera</h3>
            <p>Tire uma foto nítida da validade. O app tenta preencher a data automaticamente, mas você deve conferir antes de salvar.</p>
          </div>

          <label className="file-button" htmlFor="expirationImage">
            📷 Escolher foto
            <input
              id="expirationImage"
              type="file"
              accept="image/*"
              capture="environment"
              onChange={handleImageChange}
            />
          </label>

          {imagePreview && (
            <img className="image-preview" src={imagePreview} alt="Prévia da validade enviada" />
          )}

          {ocrMessage && (
            <div className={`ocr-message ${ocrStatus}`}>
              {ocrMessage}
            </div>
          )}

          {extractedText && (
            <details className="ocr-details">
              <summary>Ver texto reconhecido</summary>
              <p>{extractedText}</p>
            </details>
          )}
        </div>

        <div className="form-actions">
          <button type="submit" className="primary-button" disabled={!canSave}>
            {isEditing ? 'Salvar alterações' : 'Adicionar item'}
          </button>
          <button type="button" className="ghost-button" onClick={onCancel}>
            Limpar
          </button>
        </div>
      </form>
    </section>
  )
}
