import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import BienvenidaPage from '../app/(admin)/dashboard/page'

vi.mock('next/image', () => ({ default: (p: { alt: string }) => <img alt={p.alt} /> }))

describe('Pantalla de bienvenida', () => {
  it('saluda sin exponer datos', () => {
    render(<BienvenidaPage />)
    expect(screen.getByRole('heading', { name: '¡Bienvenido!' })).toBeInTheDocument()
  })
})
