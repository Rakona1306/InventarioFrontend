import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor, fireEvent } from '@testing-library/react'
import BuscadorCategoria from '../components/modal/productos/BuscadorCategoria'

// apiAuth es el axios compartido; lo mockeamos para no pegar al backend.
const get = vi.fn()
vi.mock('../fonts/helper/global', () => ({ apiAuth: { get: (...a: unknown[]) => get(...a) } }))

beforeEach(() => {
  get.mockReset()
  get.mockResolvedValue({ data: { data: [
    { id: 3, nombre: 'Papelería', total_productos: 12 },
    { id: 5, nombre: 'Papel especial', total_productos: 4 },
  ] } })
})

describe('BuscadorCategoria', () => {
  it('al enfocar muestra sugerencias por defecto (buscar vacío)', async () => {
    render(<BuscadorCategoria onSelect={vi.fn()} />)
    fireEvent.focus(screen.getByPlaceholderText('Escribe una categoría'))

    await waitFor(() => expect(get).toHaveBeenCalledWith('/productos/categorias', { params: { buscar: '', activo: 1 } }))
    expect(await screen.findByText('Papelería')).toBeInTheDocument()
  })

  it('al elegir una categoría llama onSelect con su id y la fija en el input', async () => {
    const onSelect = vi.fn()
    render(<BuscadorCategoria onSelect={onSelect} />)
    fireEvent.focus(screen.getByPlaceholderText('Escribe una categoría'))

    fireEvent.mouseDown(await screen.findByText('Papelería'))

    expect(onSelect).toHaveBeenCalledWith('3')
    expect(screen.getByDisplayValue('Papelería')).toBeInTheDocument()
  })

  it('la "x" limpia el filtro (onSelect con cadena vacía)', () => {
    const onSelect = vi.fn()
    render(<BuscadorCategoria nombreInicial="Papelería" onSelect={onSelect} />)
    fireEvent.click(screen.getByTitle('Quitar filtro de categoría'))

    expect(onSelect).toHaveBeenCalledWith('')
    expect(screen.getByPlaceholderText('Escribe una categoría')).toHaveValue('')
  })
})
