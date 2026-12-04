const { test, expect } = require('@playwright/test');

const usuarios = require('../data/usuarios.json');

test('Login com usuário e senha inválidos', async ({ page }) => {

  await page.goto('/');

  await page.locator('[data-test="username"]').fill(usuarios.usuarioInvalido.username);

  await page.locator('[data-test="password"]').fill(usuarios.usuarioInvalido.password);

  await page.locator('[data-test="login-button"]').click();

  await expect(page.locator('[data-test="error"]')).toBeVisible();

  await expect(page.locator('[data-test="error"]')).toContainText('Username and password do not match');

});