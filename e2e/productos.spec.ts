import { test, expect } from '@playwright/test'

test('productos: listar, buscar y ordenar reflejan el filtro en la URL', async ({ page }) => {
  await page.goto('/dashboard/productos')
  await expect(page.getByRole('heading', { name: 'Productos' })).toBeVisible()

  await page.getByPlaceholder('Nombre, SKU o código de barras').fill('a')
  await page.getByTitle('Buscar').click()
  await expect(page).toHaveURL(/[?&]buscar=a/)

  await page.getByLabel('Ordenar por').selectOption('precio')
  await expect(page).toHaveURL(/[?&]orden=precio/)
})
