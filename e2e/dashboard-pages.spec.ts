import { test, expect } from '@playwright/test'

// Todas las páginas del sidebar (ver GRUPOS en components/estructura/HeaderRender.tsx).
const paginas = [
  '/dashboard/usuarios',
  '/dashboard/roles',
  '/dashboard/productos',
  '/dashboard/stock',
  '/dashboard/categorias',
  '/dashboard/marcas',
  '/dashboard/unidades-medida',
  '/dashboard/atributos',
  '/dashboard/atributo-valores',
  '/dashboard/proveedores',
  '/dashboard/almacenes',
  '/dashboard/ubicaciones',
  '/dashboard/reportes',
]

for (const href of paginas) {
  test(`${href} carga sin errores y muestra un encabezado`, async ({ page }) => {
    await page.goto(href)
    await expect(page).toHaveURL(new RegExp(`${href}$`))
    await expect(page.locator('h1, h2').first()).toBeVisible()
  })
}
