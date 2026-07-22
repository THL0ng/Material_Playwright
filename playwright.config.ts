import { defineConfig, devices } from '@playwright/test';
import * as path from 'path';
import * as dotenv from 'dotenv';

// 1. Load biến môi trường
const nodeEnv = process.env.NODE_ENV || 'staging'; // Mặc định là staging nếu không set
dotenv.config({ path: path.resolve(__dirname, 'envs', `.env.${nodeEnv}`) });

if (!process.env.BASE_URL) {
  throw new Error("LỖI: Biến môi trường 'BASE_URL' chưa được thiết lập.");
}

export default defineConfig({
  testDir: './tests',
  workers: process.env.CI ? 1 : 1,

  reporter: [
    ['list'],
    ['allure-playwright', {
      detail: true,
      outputFolder: 'allure-results',
      suiteTitle: false,
    }],
  ],

  use: {
    baseURL: process.env.BASE_URL,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'on-first-retry',

    // Cấu hình định dạng locale (ví dụ: tiếng Anh - Mỹ hoặc Anh - Anh)
    locale: 'en-US', // hoặc 'en-GB'

    // Cấu hình múi giờ (ví dụ: giờ chuẩn UTC hoặc múi giờ cụ thể)
    timezoneId: 'UTC', // hoặc 'Asia/Ho_Chi_Minh', 'America/New_York', ..

    permissions: ['geolocation', 'notifications', 'camera', 'microphone'],


  },

  projects: [
    // Project Setup: Chạy độc lập để lấy storageState
    {
      name: 'setup',
      testMatch: /auth\.setup\.ts/,
      use: {
        ...devices['Desktop Chrome'],
        headless: false, // Để bạn nhìn thấy quá trình login khi debug
      }
    },

    // Project Test: Phụ thuộc vào setup
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        // Nạp file storageState đã tạo từ project 'setup'
        storageState: '.auth/storage.json',
      },
      dependencies: ['setup'], // Kích hoạt setup trước khi test chạy
    },


    // 👇 Project mới: dùng cho TC không cần đăng nhập qua authentication
    {
      name: 'chromium-no-auth',
      testMatch: /.*\.spec\.ts$/, // chỉ chạy file có hậu tố .spec.ts
      use: {
        ...devices['Desktop Chrome'],
      },
    },
  ],
});