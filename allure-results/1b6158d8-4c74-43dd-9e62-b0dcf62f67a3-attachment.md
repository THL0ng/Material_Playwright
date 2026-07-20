# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e\test-exemple.spec.ts >> Kiểm tra tích hợp Allure + Trace Viewer >> TC02 - Test fail (kiểm tra trace/video/screenshot có attach vào Allure không)
- Location: tests\e2e\test-exemple.spec.ts:25:7

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator:  locator('h1')
Expected: "Cái tiêu đề này chắc chắn sai"
Received: "Playwright enables reliable web automation for testing, scripting, and AI agents."
Timeout:  5000ms

Call log:
  - Expect "toHaveText" with timeout 5000ms
  - waiting for locator('h1')
    13 × locator resolved to <h1 class="hero__title heroTitle_ohkl">…</h1>
       - unexpected value "Playwright enables reliable web automation for testing, scripting, and AI agents."

```

```yaml
- heading "Playwright enables reliable web automation for testing, scripting, and AI agents." [level=1]
```

# Test source

```ts
  1  | import { test, expect } from '../../src/fixtures/base-test';
  2  | import * as allure from 'allure-js-commons';
  3  | 
  4  | test.describe('Kiểm tra tích hợp Allure + Trace Viewer', () => {
  5  | 
  6  |   test('TC01 - Test pass (kiểm tra report + step hiển thị đúng)', async ({ page, loginPage }) => {
  7  |     allure.severity('normal');
  8  |     allure.tags('smoke', 'allure-check');
  9  |     allure.description('Test này dùng để verify: report Allure lên đúng, test.step hiển thị đúng, fixture loginPage hoạt động.');
  10 | 
  11 |     await test.step('Mở trang chủ Playwright', async () => {
  12 |       await page.goto('https://playwright.dev');
  13 |     });
  14 | 
  15 |     await test.step('Kiểm tra tiêu đề trang', async () => {
  16 |       await expect(page).toHaveTitle(/Playwright/);
  17 |     });
  18 | 
  19 |     await test.step('Chụp thêm 1 attachment thủ công để test', async () => {
  20 |       // Gắn thêm 1 attachment text để chắc chắn allure.attachment() hoạt động
  21 |       await allure.attachment('ghi-chu', 'Đây là test pass, dùng để verify pipeline', 'text/plain');
  22 |     });
  23 |   });
  24 | 
  25 |   test('TC02 - Test fail (kiểm tra trace/video/screenshot có attach vào Allure không)', async ({ page }) => {
  26 |     allure.severity('critical');
  27 |     allure.tags('negative', 'allure-check');
  28 |     allure.description('Test này CỐ TÌNH fail để kiểm tra trace, video, screenshot có tự động attach vào Allure report hay không.');
  29 | 
  30 |     await test.step('Mở trang chủ Playwright', async () => {
  31 |       await page.goto('https://playwright.dev');
  32 |     });
  33 | 
  34 |     await test.step('Cố tình assert sai để test fail', async () => {
  35 |       // Assert sai có chủ đích -> test sẽ fail -> trigger screenshot/video/trace
> 36 |       await expect(page.locator('h1')).toHaveText('Cái tiêu đề này chắc chắn sai');
     |                                        ^ Error: expect(locator).toHaveText(expected) failed
  37 |     });
  38 |   });
  39 | 
  40 | });
```