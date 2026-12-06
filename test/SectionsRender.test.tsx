import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import type { ReactNode } from 'react'
import { SectionsRender } from '../components/estructura/HeaderRender'
import type { Me } from '@/interfaces/MyInfoInterface'
import type { Permiso } from '@/interfaces/Permisos'

vi.mock('next/link', () => ({
  default: ({ href, children }: { href: string; children: ReactNode }) => <a href={href}>{children}</a>,
}))
vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn() }),
  usePathname: () => '/dashboard',
}))

const permiso = (pagina: string): Permiso => ({
  id_pagina: 1, id_rol: 1, ruta: '', pagina, puede_ver: true,
  puede_crear: false, puede_editar: false, puede_eliminar: false,
})
const me = (paginas: string[]): Me => ({
  permisos: paginas.map(permiso),
  usuario: { id: 1, nombres: '', apellidos: '', edad: 0, dni: '', email: '', id_role: 1, rol: '' },
})

describe('SectionsRender (menú lateral)', () => {
  it('siempre muestra "Inicio" apuntando al dashboard', () => {
    render(<SectionsRender me={me([])} />)
    expect(screen.getByText('Inicio').closest('a')).toHaveAttribute('href', '/dashboard')
  })

  it('muestra solo los grupos permitidos', () => {
    render(<SectionsRender me={me(['PRODUCTOS'])} />)
    expect(screen.getByText('Inventario')).toBeInTheDocument()
    expect(screen.queryByText('Organización')).not.toBeInTheDocument()
  })

  it('oculta un grupo cuando puede_ver es falso', () => {
    const sinVer: Me = { ...me(['PRODUCTOS']), permisos: [{ ...permiso('PRODUCTOS'), puede_ver: false }] }
    render(<SectionsRender me={sinVer} />)
    expect(screen.queryByText('Inventario')).not.toBeInTheDocument()
  })
})
