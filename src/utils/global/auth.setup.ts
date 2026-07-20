import { test as setup } from '@playwright/test';
import * as path from 'path';
import * as fs from 'fs';
import { AuthFactory } from '@utils/global/auth.factory';

const authFile = path.join(__dirname, '../.auth/storage.json');

setup('authenticate', async ({ page }) => {
  console.log('\n>>> [AUTH SETUP]: Bắt đầu...');

  await page.goto(process.env.BASE_URL!);

  // --- Truyền hàm xử lý auth ---
  await AuthFactory.openPage(page, process.env.BASE_URL!);
  // ------------------

  // --- Xác Nhận Đăng Nhập Thành Công ---
  await AuthFactory.verifyApi(page, process.env.BASE_URL!, 'Login successfully');

  // --- Lưu Session ---
  // if (!fs.existsSync(path.dirname(authFile))) {
  //   fs.mkdirSync(path.dirname(authFile), { recursive: true });
  // }
  // await page.context().storageState({ path: authFile });

  console.log('>>> [AUTH SETUP]: Xong!');
});