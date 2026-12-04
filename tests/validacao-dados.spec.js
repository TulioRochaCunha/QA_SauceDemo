const { test, expect } = require('@playwright/test');

test('Validar campos obrigatórios do login', async ({ page }) => {

  await page.goto('/');

  await page.locator('[data-test="login-button"]').click();

  await expect(page.locator('[data-test="error"]')).toBeVisible();

  await expect(page.locator('[data-test="error"]')).toContainText('Username is required');

});