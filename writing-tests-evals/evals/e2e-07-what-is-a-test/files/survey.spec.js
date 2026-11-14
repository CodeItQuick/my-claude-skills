import { test, expect } from '@playwright/test';

test('plays a survey', async ({ page }) => {
    await page.goto('/survey');
    if (await page.getByRole('button', { name: 'Start' }).isVisible()) {
        await page.getByRole('button', { name: 'Start' }).click();
    }
    await expect(page.getByRole('heading')).toHaveText('Question 1');
});
