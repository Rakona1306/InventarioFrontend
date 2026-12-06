import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import type { AppRouterInstance } from 'next/dist/shared/lib/app-router-context.shared-runtime'
import { FormLogin } from '../app/(auth)/@components/FormLogin'

const { post } = vi.hoisted(() => ({ post: vi.fn() }))
// global.ts (importado transitivamente) usa axios.create + interceptors.
vi.mock('axios', () => ({
  default: { post, create: () => ({ interceptors: { request: { use: vi.fn() } }, get: vi.fn() }) },
}))
vi.mock('sonner', () => ({ toast: { success: vi.fn(), error: vi.fn() } }))

beforeEach(() => {
  post.mockReset()
  localStorage.clear()
})

describe('FormLogin', () => {
  it('con login correcto guarda el token y redirige a la bienvenida', async () => {
    post.mockResolvedValue({ status: 200, data: { access_token: 'tok', message: 'ok' } })
    const push = vi.fn()
    render(<FormLogin router={{ push } as unknown as AppRouterInstance} />)

    fireEvent.click(screen.getByRole('button', { name: /iniciar sesión/i }))

    await waitFor(() => expect(push).toHaveBeenCalledWith('/dashboard'))
    expect(localStorage.getItem('token')).toBe('tok')
  })

  it('con error de credenciales no redirige', async () => {
    post.mockRejectedValue({ response: { data: { message: 'Credenciales inválidas' } } })
    const push = vi.fn()
    render(<FormLogin router={{ push } as unknown as AppRouterInstance} />)

    fireEvent.click(screen.getByRole('button', { name: /iniciar sesión/i }))

    await waitFor(() => expect(post).toHaveBeenCalled())
    expect(push).not.toHaveBeenCalled()
  })
})
