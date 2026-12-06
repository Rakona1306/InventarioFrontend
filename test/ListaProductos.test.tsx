import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import type { ReactNode } from 'react'
import ListaProductos from '../components/modal/productos/ListaProductos'
import type { ProductoListItem } from '@/interfaces/ProductoInterface'

// next/link como ancla simple (sin contexto de router en tests).
vi.mock('next/link', () => ({
  default: ({ href, children, ...rest }: { href: string; children: ReactNode }) => <a href={href} {...rest}>{children}</a>,
}))

const producto: ProductoListItem = {
  id: 12, nombre: 'Cuaderno A4', nombre_sku: 'CUA-A4', requiere_vencimiento: 0,
  id_categoria: 3, categoria: 'Papelería', id_marca: 5, marca: 'Norma', unidad: 'und',
  total_variantes: 3, variantes_activas: 2,
  precio_venta_min: '4.50', precio_venta_max: '7.90', stock_total: '120.000',
  created_at: '2026-11-20 10:00:00', updated_at: '2026-11-29 12:00:00',
}

describe('ListaProductos', () => {
  it('muestra el producto y enlaza a su detalle', () => {
    render(<ListaProductos productos={[producto]} />)
    expect(screen.getByText('Cuaderno A4')).toBeInTheDocument()
    expect(screen.getByLabelText('Ver detalle')).toHaveAttribute('href', '/dashboard/productos/12')
  })

  it('muestra el estado vacío', () => {
    render(<ListaProductos productos={[]} />)
    expect(screen.getByText('No hay productos')).toBeInTheDocument()
  })
})
