import { test as setup, expect } from '@playwright/test'

const authFile = 'e2e/.auth/user.json'
// Fallback a las credenciales de desarrollo ya presentes en FormLogin.
const email = process.env.E2E_EMAIL || 'juancajas1905@gmail.com'
const password = process.env.E2E_PASSWORD || 'password1306!'

setup('iniciar sesión', async ({ page }) => {
  await page.goto('/login')
  await page.getByPlaceholder('Escribe tu email').fill(email)
  await page.getByPlaceholder('Escribe tu contraseña').fill(password)
  await page.getByRole('button', { name: /iniciar sesión/i }).click()

  await expect(page.getByRole('heading', { name: '¡Bienvenido!' })).toBeVisible()
  await page.context().storageState({ path: authFile })
})
