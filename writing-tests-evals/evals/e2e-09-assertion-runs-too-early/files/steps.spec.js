import { test, expect } from '@playwright/test';

test('shows the score', async ({ page }) => {
    await page.goto('/results');
    expect(await page.getByText('Score').isVisible()).toBe(true);
});

test('shows three steps', async ({ page }) => {
    await page.goto('/lesson');
    const steps = await page.getByRole('listitem').count();
    expect(steps).toBe(3);
});

test('lists three answers', async ({ page }) => {
    await page.goto('/review');
    await expect(page.getByRole('listitem')).toHaveCount(3);
});
