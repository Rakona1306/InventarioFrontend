import { test, expect } from '@playwright/test'

test('el enlace Inicio del menú lleva a la bienvenida', async ({ page }) => {
  await page.goto('/dashboard/productos')
  await page.getByRole('link', { name: 'Inicio' }).click()

  await expect(page).toHaveURL(/\/dashboard$/)
  await expect(page.getByRole('heading', { name: '¡Bienvenido!' })).toBeVisible()
})
