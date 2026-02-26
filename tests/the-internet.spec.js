const { test, expect } = require('@playwright/test');

const BASE_URL = 'https://the-internet.herokuapp.com';

//
// 1️⃣ Login Success Test
//
test('Login - Success', async ({ page }) => {
  await page.goto(`${BASE_URL}/login`);

  await page.fill('#username', 'tomsmith');
  await page.fill('#password', 'SuperSecretPassword!');
  await page.click('button[type="submit"]');

  const flash = page.locator('#flash');
  await expect(flash).toContainText('You logged into a secure area!');

  await page.screenshot({ path: 'login-success.png' });
});

//
// 2️⃣ Login Failure Test
//
test('Login - Failure', async ({ page }) => {
  await page.goto(`${BASE_URL}/login`);

  await page.fill('#username', 'wrongUser');
  await page.fill('#password', 'wrongPass');
  await page.click('button[type="submit"]');

  await expect(page.locator('#flash'))
    .toContainText('Your username is invalid!');
});

//
// 3️⃣ Dropdown Test
//
test('Dropdown Selection', async ({ page }) => {
  await page.goto(`${BASE_URL}/dropdown`);

  const dropdown = page.locator('#dropdown');

  await dropdown.selectOption('1');
  await expect(dropdown).toHaveValue('1');

  await dropdown.selectOption('2');
  await expect(dropdown).toHaveValue('2');

  await page.screenshot({ path: 'dropdown.png' });
});

//
// 4️⃣ Checkboxes Test
//
test('Checkbox Interaction', async ({ page }) => {
  await page.goto(`${BASE_URL}/checkboxes`);

  const checkbox1 = page.locator('input[type="checkbox"]').first();
  const checkbox2 = page.locator('input[type="checkbox"]').nth(1);

  await checkbox1.check();
  await expect(checkbox1).toBeChecked();

  await checkbox2.uncheck();
  await expect(checkbox2).not.toBeChecked();

  await page.screenshot({ path: 'checkboxes.png' });
});

//
// 5️⃣ JavaScript Alert Test
//
test('Handle JavaScript Alert', async ({ page }) => {
  await page.goto(`${BASE_URL}/javascript_alerts`);

  page.once('dialog', async dialog => {
    await dialog.accept();
  });

  await page.click('text=Click for JS Alert');

  await expect(page.locator('#result'))
    .toContainText('You successfully clicked an alert');
});

//
// 6️⃣ Drag and Drop Test (Stable Version)
//
test('Drag and Drop', async ({ page }) => {
  await page.goto(`${BASE_URL}/drag_and_drop`);

  const boxA = page.locator('#column-a');
  const boxB = page.locator('#column-b');

  await boxA.dragTo(boxB);

  // Wait small time for UI update
  await page.waitForTimeout(1000);

  await expect(boxA).toContainText('B');
});

//
// 7️⃣ File Upload Test
//
test('File Upload', async ({ page }) => {
  await page.goto(`${BASE_URL}/upload`);

  await page.setInputFiles('#file-upload', {
    name: 'test.txt',
    mimeType: 'text/plain',
    buffer: Buffer.from('This is test file'),
  });

  await page.click('#file-submit');

  await expect(page.locator('h3'))
    .toHaveText('File Uploaded!');
});

//
// 8️⃣ Table Data Verification
//
test('Verify Table Data', async ({ page }) => {
  await page.goto(`${BASE_URL}/tables`);

  const emailCell = page.locator('#table1 tbody tr').first().locator('td').nth(2);

  await expect(emailCell).toContainText('@');
});