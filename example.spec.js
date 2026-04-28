import { test, expect } from '@playwright/test';
import { postMultipleMessage } from './utils/postMessage';

test('open message sample app', async ({ page }) => {
await postMultipleMessage(page);


//Asseration(Verying)
await expect(page.getByText('Hello Playwright!')).toBeVisible();
await expect(page.getByText('Hello Playwright1!')).toBeVisible();
await expect(page.getByText('Hello Playwright2!')).toBeVisible();
await expect(page.getByText('Hello Playwright3!')).toBeVisible();
await page.waitForTimeout(5000);
});