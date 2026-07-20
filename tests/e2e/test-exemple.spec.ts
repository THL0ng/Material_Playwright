import { test, expect } from '../../src/fixtures/base-test';

test.describe('Login Page', () => {

  test('TC01 - Test pass', async ({ page }) => {
    
    await test.step('Mở trang chủ', async () => {
      await page.goto(process.env.BASE_URL!);
    });

    await test.step('Kiểm tra tiêu đề', async () => {
      await expect(page.locator('input[type="email"]')).toBeVisible({ timeout: 5000 });
      console.log('>>> [TEST EXEMPLE]: Kiểm tra tiêu đề thành công');
    });
  });
});