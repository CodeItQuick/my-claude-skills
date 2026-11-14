import { test, expect } from '@playwright/test';

test('counts an added item', async ({ page }) => {
    await page.goto('/shop');
    await page.getByRole('button', { name: 'Add to cart' }).click();
    const count = await page.locator('#cart-count').textContent();
    expect(count).toBe('1');
});

test('links Checkout to the checkout page', async ({ page }) => {
    await page.goto('/shop');
    const href = await page.getByRole('link', { name: 'Checkout' }).getAttribute('href');
    expect(href).toBe('/checkout');
});
