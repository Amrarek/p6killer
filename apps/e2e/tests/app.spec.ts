import { test, expect } from '@playwright/test';

test('should display CPM App title', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveTitle(/P6Killer/);
  await expect(page.getByRole('heading', { name: 'CPM App' })).toBeVisible();
  await expect(page.getByText('Modern construction scheduling with Critical Path Method')).toBeVisible();
});

test('should display sample activities', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { name: 'Sample Activities' })).toBeVisible();
  await expect(page.getByText('Foundation - 10 days')).toBeVisible();
  await expect(page.getByText('Framing - 14 days')).toBeVisible();
  await expect(page.getByText('Roofing - 7 days')).toBeVisible();
});