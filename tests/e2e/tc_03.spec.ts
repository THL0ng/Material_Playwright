import { test, expect } from '../../src/fixtures/base-test';
import { DetectUserPage } from '../../src/pages/DetectUserPage';

test.describe('Detect User Page', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(process.env.BASE_URL!);
    });


    test('TC01 - Test detect user Location and timezone', async ({ detect }) => {
        await detect.clickDetectUserLink();
    });

    // Xử lý Location,timezone, permissions bằng cách truyền location, timezone, permissions vào playwright.config.ts.
});