const { test, expect } = require('@playwright/test');

const usuarios = require('../data/usuarios.json');

test('Login com usuário e senha válidos', async ({ page }) => {

  await page.goto('/');

  await page.locator('[data-test="username"]').fill(usuarios.usuarioValido.username);

  await page.locator('[data-test="password"]').fill(usuarios.usuarioValido.password);

  await page.locator('[data-test="login-button"]').click();

  await expect(page).toHaveURL(/inventory.html/);

  await expect(page.locator('[data-test="title"]')).toHaveText('Products');

});