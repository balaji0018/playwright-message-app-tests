import { test, expect } from '@playwright/test';


export async function postMultipleMessage(page){
await page.goto('https://message-sample-app-d1926.web.app/');
await expect(page).toHaveTitle(/MessageSampleApp/);
await page.getByPlaceholder('Share a quick update...').fill('Hello Playwright!');
await page.getByRole('button', { name: 'Post' }).click();
await page.getByPlaceholder('Share a quick update...').fill('Hello Playwright1!');
await page.getByRole('button', { name: 'Post' }).click();
await page.getByPlaceholder('Share a quick update...').fill('Hello Playwright2!');
await page.getByRole('button', { name: 'Post' }).click();
await page.getByPlaceholder('Share a quick update...').fill('Hello Playwright3!');
await page.waitForTimeout(3000);
await page.getByRole('button', { name: 'Post' }).click();
}