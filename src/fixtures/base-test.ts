import { test as base, Page } from '@playwright/test';
import { RegisterPage } from '../pages/RegisterPage';
import { TodolistPage } from '../pages/TodolistPage';
import { DragandDropPage } from '../pages/DragandDropPage';
import { OpenNewTabPage } from '../pages/OpenNewTabPage';
import { DetectUserPage } from '../pages/DetectUserPage';
import { MessagePage } from '../pages/MessagePage';
import { OTPPage } from '../pages/OTP_Page';
import { DownloadFilePage } from '../pages/DownloadFilePage';

// 1. Định nghĩa các fixture bạn sẽ dùng
type MyFixtures = {
  registerPage: RegisterPage;
  todolistPage: TodolistPage;
  draganddropPage: DragandDropPage;
  openNewTab : OpenNewTabPage;
  detect : DetectUserPage;
  inform : MessagePage;
  OTP : OTPPage;
  downloadFile : DownloadFilePage;

  
};

// 2. Mở rộng test của Playwright
export const test = base.extend<MyFixtures>({
  // Tự động khởi tạo registerPage khi được gọi trong test
  registerPage: async ({ page }, use) => {
    await use(new RegisterPage(page));
  },

  todolistPage: async ({ page }, use) => {
    await use(new TodolistPage(page));
  },

  draganddropPage: async ({ page }, use) => {
    await use(new DragandDropPage(page));
  },

  openNewTab: async ({ page }, use) => {
    await use(new OpenNewTabPage(page));
  },

  detect: async ({ page }, use) => {
    await use(new DetectUserPage(page));
  },

  inform: async ({ page }, use) => {
    await use(new MessagePage(page));
  },
  

  OTP: async ({ page }, use) => {
    await use(new OTPPage(page));
  },

  downloadFile: async ({ page }, use) => {
    await use(new DownloadFilePage(page));
  },


});



// 3. Export lại expect để dùng đồng bộ
export { expect } from '@playwright/test';
