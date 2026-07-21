import { test as base, Page } from '@playwright/test';
import * as allure from 'allure-js-commons'; 
import * as fs from 'fs';
import { RegisterPage } from '../pages/RegisterPage';
import { TodolistPage } from '@pages/TodolistPage';
import { DragandDropPage } from '@pages/DragandDropPage';
import { OpenNewTabPage } from '@pages/OpenNewTabPage';

// 1. Định nghĩa các fixture bạn sẽ dùng
type MyFixtures = {
  registerPage: RegisterPage;
  todolistPage: TodolistPage;
  draganddropPage: DragandDropPage;
  openNewTab : OpenNewTabPage;

  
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
});



// 3. Export lại expect để dùng đồng bộ
export { expect } from '@playwright/test';
