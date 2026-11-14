import { test, expect } from '@playwright/test';

test('loads the next question', async ({ page }) => {
    await page.goto('/quiz');
    await page.getByRole('button', { name: 'Answer' }).click();
    await page.waitForTimeout(600);
    expect(await page.getByRole('heading').textContent()).toBe('Question 2');
});

test('opens the review', async ({ page }) => {
    await page.goto('/quiz');
    await page.getByRole('link', { name: 'Review' }).click();
    await expect(page.getByRole('heading')).toHaveText('Your answers');
});
