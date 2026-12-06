import { test, expect } from '@playwright/test'

test('un usuario autenticado llega a la pantalla de bienvenida', async ({ page }) => {
  await page.goto('/dashboard')
  await expect(page.getByRole('heading', { name: '¡Bienvenido!' })).toBeVisible()
})
