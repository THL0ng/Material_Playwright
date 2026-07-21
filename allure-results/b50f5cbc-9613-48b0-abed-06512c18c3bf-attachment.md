# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e\tc_02.spec.ts >> Open New Tab Page >> TC02 - Test open new tab page
- Location: tests\e2e\tc_02.spec.ts:10:9

# Error details

```
Error: expect(page).toHaveTitle(expected) failed

Expected: "This domain is for use in documentation examples without needing permission. Avoid use in operations."
Received: "Example Domain"
Timeout:  5000ms

Call log:
  - Expect "toHaveTitle" with timeout 5000ms
    14 × unexpected value "Example Domain"

```

```yaml
- heading "Example Domain" [level=1]
- paragraph: This domain is for use in documentation examples without needing permission. Avoid use in operations.
- paragraph:
  - link "Learn more":
    - /url: https://iana.org/domains/example
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | import { OpenNewTabPage } from '@pages/OpenNewTabPage';
  3  | 
  4  | test.describe('Open New Tab Page', () => {
  5  | 
  6  |     test.beforeEach(async ({ page }) => {
  7  |         await page.goto(process.env.BASE_URL!);
  8  |     });
  9  | 
  10 |     test('TC02 - Test open new tab page', async ({ page }) => {
  11 |         const openNewTabPage = new OpenNewTabPage(page);
  12 |         await openNewTabPage.clickOpenNewTab();
  13 | 
  14 | 
  15 |         const newTab = await openNewTabPage.clickAndGetNewTab();
> 16 |         await expect(newTab).toHaveTitle('This domain is for use in documentation examples without needing permission. Avoid use in operations.');
     |                              ^ Error: expect(page).toHaveTitle(expected) failed
  17 |     });
  18 | 
  19 | });
```