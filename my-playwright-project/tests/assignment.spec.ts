import { test, expect } from '@playwright/test';

test('Locators & Login', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  // Assert URL
  await expect(page).toHaveURL(/inventory.html/);

  // Assert heading
  await expect(page.getByText('Products')).toBeVisible();

  // Assert 6 products
  const items = page.locator('.inventory_item');
  await expect(items).toHaveCount(6);
});

test('Filter & Cart', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  // Add Backpack using filter()
  const backpack = page.locator('.inventory_item')
    .filter({ hasText: 'Sauce Labs Backpack' });

  await backpack.getByRole('button', { name: 'Add to cart' }).click();

  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

  // Add Bike Light
  const bikeLight = page.locator('.inventory_item')
    .filter({ hasText: 'Sauce Labs Bike Light' });

  await bikeLight.getByRole('button', { name: 'Add to cart' }).click();

  await expect(page.locator('.shopping_cart_badge')).toHaveText('2');

  // Remove Backpack
  await backpack.getByRole('button', { name: 'Remove' }).click();

  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
});

test('Assertions', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('wrong_password');
  await page.getByRole('button', { name: 'Login' }).click();

  const errorMessage = page.locator('[data-test="error"]');

  // 1. visible
  await expect(errorMessage).toBeVisible();

  // 2. contains text
  await expect(errorMessage).toContainText('do not match');

  // 3. input has error class
  await expect(page.locator('#user-name')).toHaveClass(/error/);
  await expect(page.locator('#password')).toHaveClass(/error/);

  // 4. close error
  await page.locator('.error-button').click();

  await expect(errorMessage).not.toBeVisible();
});

test('Sort', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  // Login
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  // เลือก sort: Price Low to High
  await page.locator('[data-test="product-sort-container"]').selectOption('lohi');

  // ดึงราคาของสินค้าชิ้นแรก
  const firstPrice = page.locator('.inventory_item_price').first();

  await expect(firstPrice).toHaveText('$7.99');
});