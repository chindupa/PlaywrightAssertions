import { test, expect } from '@playwright/test';

// Verify Quick Transaction flow for the sample banking application.
// This script logs in, performs a transfer transaction, and ensures the
// transaction reference is recorded in the history.

test('Verify Quick Transaction flow', async ({ page }) => {
  test.setTimeout(120000); // allow 2 minutes for entire flow
  // 1. Navigate to login page (longer timeout for slow network)
  await page.goto('https://bakkappan.github.io/Testers-Talk-Practice-Site/index.html');

  // 2. Enter credentials and login
  await page.getByPlaceholder('Username').fill('TestersTalk');
  await page.getByPlaceholder('Password').fill('TestersTalk');
  await page.locator('id=appName').selectOption('Banking');

  // wait for navigation to banking page after clicking login
  //await Promise.all([
   // page.waitForURL(/Banking-Project-Demo.html/, { timeout: 10000 }),
    page.getByRole('button', { name: 'Login' }).click(),
  //]);

  // 3. Post-login assertions
  await expect(page).toHaveURL(/Banking-Project-Demo.html/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Sample Banking Application/);
  await expect(page.locator('text=Welcome to the Testers Talk Banking Application')).toBeVisible();

  // 4. Open quick transactions panel
  await page.getByRole('link', { name: /Quick Transactions/ }).click();
  await expect(page.getByRole('heading', { name: /Quick Transactions/ })).toBeVisible();

  // 5. Fill transaction form for a transfer
  await page.selectOption('#transactionType', 'transfer');
  await page.getByPlaceholder('Enter amount').fill('100');
  await page.getByPlaceholder('Enter account number').fill('456734');
  await page.getByPlaceholder('Transaction description').fill('Automated transfer');

  // 6. Submit and confirm transaction
  await page.getByRole('button', { name: 'Submit' }).click();
  await expect(page.getByRole('heading', { name: /Transaction Confirmation/ })).toBeVisible();
  await page.getByRole('button', { name: 'Confirm' }).click();

  // 7. Capture reference number from success screen
  const reference = (await page.locator('#successReference').innerText()).trim();
  expect(reference).not.toBe('');

  // 8. Navigate to transaction history and validate the reference
  await page.getByRole('link', { name: /Transaction History/ }).click();
  await expect(page.getByRole('heading', { name: /Transaction History/ })).toBeVisible({ timeout: 10000 });
  await expect(page.locator('#transactionHistory')).toContainText(reference);
});