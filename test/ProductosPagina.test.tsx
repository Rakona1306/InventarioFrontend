import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import ProductosPagina from '../components/modal/productos/ProductosPagina'

const { push } = vi.hoisted(() => ({ push: vi.fn() }))
vi.mock('next/navigation', () => ({
  useRouter: () => ({ push }),
  usePathname: () => '/dashboard/productos',
}))
// Hijos pesados aislados: cada uno tiene su propio test.
vi.mock('../components/modal/productos/AgregarProducto', () => ({ default: ({ onCancel }: { onCancel?: () => void }) => (
  <div>
    <span>form-agregar-producto</span>
    <button type="button" onClick={onCancel}>cerrar-form</button>
  </div>
) }))
vi.mock('../components/modal/productos/BuscadorCategoria', () => ({ default: () => null }))
vi.mock('../components/modal/productos/ListaProductos', () => ({ default: () => null }))

const props = {
  productos: [], totalPages: 3, currentPage: 1, categorias: [],
  buscar: undefined, categoria: undefined, orden: undefined, direccion: undefined,
}

beforeEach(() => push.mockReset())

describe('ProductosPagina', () => {
  it('renderiza el título', () => {
    render(<ProductosPagina {...props} />)
    expect(screen.getByText('Productos')).toBeInTheDocument()
  })

  it('cambiar el orden navega con el query y reinicia a la página 1', () => {
    render(<ProductosPagina {...props} />)
    fireEvent.change(screen.getByLabelText('Ordenar por'), { target: { value: 'precio' } })
    expect(push).toHaveBeenCalledWith('/dashboard/productos?orden=precio')
  })

  it('buscar con Enter navega con el término', () => {
    render(<ProductosPagina {...props} />)
    const input = screen.getByLabelText('Buscar Producto:')
    fireEvent.change(input, { target: { value: 'cuaderno' } })
    fireEvent.keyDown(input, { key: 'Enter' })
    expect(push).toHaveBeenCalledWith('/dashboard/productos?buscar=cuaderno')
  })

  it('mantiene los filtros vigentes al cambiar de página', () => {
    render(<ProductosPagina {...props} orden="precio" direccion="desc" />)
    // Pagination (MUI): ir a la página 2.
    fireEvent.click(screen.getByLabelText('Go to page 2'))
    expect(push).toHaveBeenCalledWith('/dashboard/productos?orden=precio&direccion=desc&page=2')
  })

  it('el formulario de alta se muestra arriba, sin modal, al presionar Agregar producto', () => {
    render(<ProductosPagina {...props} />)
    expect(screen.queryByText('form-agregar-producto')).not.toBeInTheDocument()

    fireEvent.click(screen.getByText('Agregar producto'))
    expect(screen.getByText('form-agregar-producto')).toBeInTheDocument()

    fireEvent.click(screen.getByText('cerrar-form'))
    expect(screen.queryByText('form-agregar-producto')).not.toBeInTheDocument()
  })
})
