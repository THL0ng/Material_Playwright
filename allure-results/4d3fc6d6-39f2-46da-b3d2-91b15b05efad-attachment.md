# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e\test-exemple.spec.ts >> Login Page >> TC01 - Test pass
- Location: tests\e2e\test-exemple.spec.ts:5:7

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('input[type="email"]')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for locator('input[type="email"]')

```

```yaml
- paragraph: Tuyển sinh khoá học Playwright Master Class
- link "Tìm hiểu thêm":
  - /url: https://playwrightvn.com/playwright-master-class-from-zero-to-hero/
- heading "Tài liệu học automation test" [level=1]
- heading "Trang thực hành selector + automation" [level=2]
- table:
  - rowgroup:
    - row "Số thứ tự Tên trang":
      - columnheader "Số thứ tự"
      - columnheader "Tên trang"
  - rowgroup:
    - 'row "1 Bài học 1: Register Page (có đủ các element)"':
      - cell "1"
      - 'cell "Bài học 1: Register Page (có đủ các element)"':
        - 'link "Bài học 1: Register Page (có đủ các element)"':
          - /url: 01-xpath-register-page.html
    - 'row "2 Bài học 2: Product page"':
      - cell "2"
      - 'cell "Bài học 2: Product page"':
        - 'link "Bài học 2: Product page"':
          - /url: 02-xpath-product-page.html
    - 'row "3 Bài học 3: Todo page"':
      - cell "3"
      - 'cell "Bài học 3: Todo page"':
        - 'link "Bài học 3: Todo page"':
          - /url: 03-xpath-todo-list.html
    - 'row "4 Bài học 4: Personal notes"':
      - cell "4"
      - 'cell "Bài học 4: Personal notes"':
        - 'link "Bài học 4: Personal notes"':
          - /url: 04-xpath-personal-notes.html
    - 'row "5 Bài học 5: Puzzle drag and drop game"':
      - cell "5"
      - 'cell "Bài học 5: Puzzle drag and drop game"':
        - 'link "Bài học 5: Puzzle drag and drop game"':
          - /url: 05-xpath-drag-and-drop.html
    - 'row "6 Bài học 6: Lý thuyết axe methods"':
      - cell "6"
      - 'cell "Bài học 6: Lý thuyết axe methods"':
        - 'link "Bài học 6: Lý thuyết axe methods"':
          - /url: 07-xpath-axe-methods.html
    - 'row "7 Bài học 7: ancestor-or-self"':
      - cell "7"
      - 'cell "Bài học 7: ancestor-or-self"':
        - 'link "Bài học 7: ancestor-or-self"':
          - /url: 08-xpath-ancestor-or-self.html
    - 'row "8 Bài học 8: descendant-or-self"':
      - cell "8"
      - 'cell "Bài học 8: descendant-or-self"':
        - 'link "Bài học 8: descendant-or-self"':
          - /url: 09-xpath-descendant-or-self.html
    - 'row "9 Bài học 9: following-sibling"':
      - cell "9"
      - 'cell "Bài học 9: following-sibling"':
        - 'link "Bài học 9: following-sibling"':
          - /url: 10-xpath-following-sibling.html
    - 'row "10 Bài học 10: preceding-sibling"':
      - cell "10"
      - 'cell "Bài học 10: preceding-sibling"':
        - 'link "Bài học 10: preceding-sibling"':
          - /url: 11-xpath-preceding-sibling.html
    - 'row "11 Bài học 11: CSS selector"':
      - cell "11"
      - 'cell "Bài học 11: CSS selector"':
        - 'link "Bài học 11: CSS selector"':
          - /url: 14-css-selector.html
    - 'row "12 Bài học 12: Playwright selector"':
      - cell "12"
      - 'cell "Bài học 12: Playwright selector"':
        - 'link "Bài học 12: Playwright selector"':
          - /url: 03-playwright-selectors.html
- heading "Tài liệu thực hành playwright" [level=2]
- table:
  - rowgroup:
    - row "Số thứ tự Tên trang":
      - columnheader "Số thứ tự"
      - columnheader "Tên trang"
  - rowgroup:
    - 'row "1 Bài học 1: Mở trang ở tab mới"':
      - cell "1"
      - 'cell "Bài học 1: Mở trang ở tab mới"':
        - 'link "Bài học 1: Mở trang ở tab mới"':
          - /url: 06-new-tab.html
    - 'row "2 Bài học 2: Thực hành DOM relation"':
      - cell "2"
      - 'cell "Bài học 2: Thực hành DOM relation"':
        - 'link "Bài học 2: Thực hành DOM relation"':
          - /url: 12-dom-nested.html
    - 'row "3 Bài học 3: Thực hành DOM biến mất nhanh"':
      - cell "3"
      - 'cell "Bài học 3: Thực hành DOM biến mất nhanh"':
        - 'link "Bài học 3: Thực hành DOM biến mất nhanh"':
          - /url: 15-auto-hide-notification.html
    - 'row "4 Bài học 4: Detect user agent"':
      - cell "4"
      - 'cell "Bài học 4: Detect user agent"':
        - 'link "Bài học 4: Detect user agent"':
          - /url: 017-detect-user-agent.html
    - 'row "5 Bài học 5: Xử lý mouse event"':
      - cell "5"
      - 'cell "Bài học 5: Xử lý mouse event"':
        - 'link "Bài học 5: Xử lý mouse event"':
          - /url: 018-mouse.html
    - 'row "6 Bài học 6: Form random enable các phần tử sau x giây"':
      - cell "6"
      - 'cell "Bài học 6: Form random enable các phần tử sau x giây"':
        - 'link "Bài học 6: Form random enable các phần tử sau x giây"':
          - /url: 019-enable-form.html
    - 'row "7 Bài học 7: Hiển thị alert, confirm, prompt"':
      - cell "7"
      - 'cell "Bài học 7: Hiển thị alert, confirm, prompt"':
        - 'link "Bài học 7: Hiển thị alert, confirm, prompt"':
          - /url: 020-alert-confirm-prompt.html
    - 'row "8 Bài học 8: Xử lý tab mới mở ra ngẫu nhiên"':
      - cell "8"
      - 'cell "Bài học 8: Xử lý tab mới mở ra ngẫu nhiên"':
        - 'link "Bài học 8: Xử lý tab mới mở ra ngẫu nhiên"':
          - /url: 021-page-random-open-new-page.html
    - 'row "9 Bài học 9: Xử lý dialog xuất hiện ngẫu nhiên"':
      - cell "9"
      - 'cell "Bài học 9: Xử lý dialog xuất hiện ngẫu nhiên"':
        - 'link "Bài học 9: Xử lý dialog xuất hiện ngẫu nhiên"':
          - /url: 025-page-with-random-dialog.html
    - 'row "10 Bài học 10: Xử lý import, export"':
      - cell "10"
      - 'cell "Bài học 10: Xử lý import, export"':
        - 'link "Bài học 10: Xử lý import, export"':
          - /url: 021-import-export.html
    - 'row "11 Bài học 11: Kéo thả, trello clone"':
      - cell "11"
      - 'cell "Bài học 11: Kéo thả, trello clone"':
        - 'link "Bài học 11: Kéo thả, trello clone"':
          - /url: 026-trello.html
    - 'row "12 Bài học 12: Xử lý TOTP"':
      - cell "12"
      - 'cell "Bài học 12: Xử lý TOTP"':
        - 'link "Bài học 12: Xử lý TOTP"':
          - /url: 028-totp.html
    - 'row "13 Bài học 13: Xử lý scroll"':
      - cell "13"
      - 'cell "Bài học 13: Xử lý scroll"':
        - 'link "Bài học 13: Xử lý scroll"':
          - /url: 029-scroll.html
    - 'row "14 Bài học 14: Upload file (single, multiple, drag-drop)"':
      - cell "14"
      - 'cell "Bài học 14: Upload file (single, multiple, drag-drop)"':
        - 'link "Bài học 14: Upload file (single, multiple, drag-drop)"':
          - /url: 030-upload.html
    - 'row "15 Bài học 15: Download file (progress, batch, authentication)"':
      - cell "15"
      - 'cell "Bài học 15: Download file (progress, batch, authentication)"':
        - 'link "Bài học 15: Download file (progress, batch, authentication)"':
          - /url: 031-download.html
    - 'row "16 Bài học 16: Playwright Sign - kí tên điện tử"':
      - cell "16"
      - 'cell "Bài học 16: Playwright Sign - kí tên điện tử"':
        - 'link "Bài học 16: Playwright Sign - kí tên điện tử"':
          - /url: 033-playwright-sign.html
    - 'row "17 Bài học 17: Text editor"':
      - cell "17"
      - 'cell "Bài học 17: Text editor"':
        - 'link "Bài học 17: Text editor"':
          - /url: 034-WYSIWYG.html
    - 'row "18 Bài học 18: HTML và Các Thẻ Thường Dùng"':
      - cell "18"
      - 'cell "Bài học 18: HTML và Các Thẻ Thường Dùng"':
        - 'link "Bài học 18: HTML và Các Thẻ Thường Dùng"':
          - /url: 035-DOM-elements.html
    - 'row "19 Bài học 19: Giải captcha"':
      - cell "19"
      - 'cell "Bài học 19: Giải captcha"':
        - 'link "Bài học 19: Giải captcha"':
          - /url: 036-captcha.html
- heading "Tài liệu thực hành selector" [level=2]
- table:
  - rowgroup:
    - row "Số thứ tự Tên trang":
      - columnheader "Số thứ tự"
      - columnheader "Tên trang"
  - rowgroup:
    - 'row "1 Bài học 1: Pages có nhiều card cấu trúc giống nhau"':
      - cell "1"
      - 'cell "Bài học 1: Pages có nhiều card cấu trúc giống nhau"':
        - 'link "Bài học 1: Pages có nhiều card cấu trúc giống nhau"':
          - /url: pages/002-locator-practice.html
- heading "Tài liệu thực hành API testing" [level=2]
- table:
  - rowgroup:
    - row "Danh mục Danh sách bài học":
      - columnheader "Danh mục"
      - columnheader "Danh sách bài học"
  - rowgroup:
    - row "Cơ bản về API 01. Lý thuyết về API 02. [Request] URL 03. [Request] Query parameter 04. [Request] Path parameter 05. [Request] Method 06. [Request & Response] Header 07. [Request] Body 08. [Response] Status code 10. [Response] Body 07. API doc":
      - cell "Cơ bản về API"
      - cell "01. Lý thuyết về API 02. [Request] URL 03. [Request] Query parameter 04. [Request] Path parameter 05. [Request] Method 06. [Request & Response] Header 07. [Request] Body 08. [Response] Status code 10. [Response] Body 07. API doc":
        - paragraph:
          - link "01. Lý thuyết về API":
            - /url: 038-status-code.html
        - paragraph
        - separator
        - paragraph
        - paragraph:
          - link "02. [Request] URL":
            - /url: ""
        - paragraph:
          - link "03. [Request] Query parameter":
            - /url: 041-query-parameter.html
        - paragraph:
          - link "04. [Request] Path parameter":
            - /url: 043-path-parameter.html
        - paragraph:
          - link "05. [Request] Method":
            - /url: 039-http-method.html
        - paragraph:
          - link "06. [Request & Response] Header":
            - /url: 040-header.html
        - paragraph:
          - link "07. [Request] Body":
            - /url: 042-request-body.html
        - paragraph
        - separator
        - paragraph
        - paragraph:
          - link "08. [Response] Status code":
            - /url: 038-status-code.html
        - paragraph:
          - link "10. [Response] Body":
            - /url: 045-api-response-body.html
        - paragraph
        - separator
        - paragraph
        - paragraph:
          - link "07. API doc":
            - /url: 044-api-doc.html
    - row "Authentication & authorization 01. Authentication & authorization":
      - cell "Authentication & authorization"
      - cell "01. Authentication & authorization":
        - paragraph:
          - link "01. Authentication & authorization":
            - /url: 037-api-authentication.html
    - row "Site demo 01. [No authentication] Todo app 02. [No authentication] Product catalog 03. [JWT - Authentication & Authorization] User management app 04. [Rate limit] Demo with rate limit":
      - cell "Site demo"
      - cell "01. [No authentication] Todo app 02. [No authentication] Product catalog 03. [JWT - Authentication & Authorization] User management app 04. [Rate limit] Demo with rate limit":
        - paragraph:
          - link "01. [No authentication] Todo app":
            - /url: api/todo-app/swagger.html
        - paragraph:
          - link "02. [No authentication] Product catalog":
            - /url: api/product-catalog/swagger.html
        - paragraph
        - separator
        - paragraph
        - paragraph:
          - link "03. [JWT - Authentication & Authorization] User management app":
            - /url: api/user-management/swagger.html
        - paragraph
        - separator
        - paragraph
        - paragraph:
          - link "04. [Rate limit] Demo with rate limit":
            - /url: api/rate-limit-demo/swagger.html
- heading "Game" [level=2]
- table:
  - rowgroup:
    - row "Số thứ tự Tên game":
      - columnheader "Số thứ tự"
      - columnheader "Tên game"
  - rowgroup:
    - 'row "1 Game 01: Đi chợ"':
      - cell "1"
      - 'cell "Game 01: Đi chợ"':
        - 'link "Game 01: Đi chợ"':
          - /url: games/001-di-cho.html
    - 'row "2 Game 02: Pikachu"':
      - cell "2"
      - 'cell "Game 02: Pikachu"':
        - 'link "Game 02: Pikachu"':
          - /url: games/002-pikachu.html
    - 'row "3 Game 03: Tìm vì tinh tú"':
      - cell "3"
      - 'cell "Game 03: Tìm vì tinh tú"':
        - 'link "Game 03: Tìm vì tinh tú"':
          - /url: games/003-vi-tinh-tu.html
    - 'row "4 Game 04: Túi mù pokemon"':
      - cell "4"
      - 'cell "Game 04: Túi mù pokemon"':
        - 'link "Game 04: Túi mù pokemon"':
          - /url: games/004-pokemon.html
    - 'row "5 Game 05: Trang trí cây thông Noel"':
      - cell "5"
      - 'cell "Game 05: Trang trí cây thông Noel"':
        - 'link "Game 05: Trang trí cây thông Noel"':
          - /url: games/005-trang-tri-cay-thong.html
    - 'row "6 Game 06: Nhạc cụ cổ đại"':
      - cell "6"
      - 'cell "Game 06: Nhạc cụ cổ đại"':
        - 'link "Game 06: Nhạc cụ cổ đại"':
          - /url: games/006-nhac-cu-co-dai.html
- link "Trở về trang chủ":
  - /url: index.html
```

# Test source

```ts
  1  | import { test, expect } from '../../src/fixtures/base-test';
  2  | 
  3  | test.describe('Login Page', () => {
  4  | 
  5  |   test('TC01 - Test pass', async ({ page }) => {
  6  |     
  7  |     await test.step('Mở trang chủ', async () => {
  8  |       await page.goto(process.env.BASE_URL!);
  9  |     });
  10 | 
  11 |     await test.step('Kiểm tra tiêu đề', async () => {
> 12 |       await expect(page.locator('input[type="email"]')).toBeVisible({ timeout: 5000 });
     |                                                         ^ Error: expect(locator).toBeVisible() failed
  13 |       console.log('>>> [TEST EXEMPLE]: Kiểm tra tiêu đề thành công');
  14 |     });
  15 |   });
  16 | });
```