import { test, expect } from '@playwright/test';

test('charges 12 for a 5 kg parcel', async ({ page }) => {
    await page.goto('/checkout?weight=5');
    await expect(page.getByTestId('shipping')).toHaveText('$12');
});

test('charges 25 above 10 kg', async ({ page }) => {
    await page.goto('/checkout?weight=11');
    await expect(page.getByTestId('shipping')).toHaveText('$25');
});
