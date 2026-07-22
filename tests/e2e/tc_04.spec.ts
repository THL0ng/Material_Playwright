import { test } from "../../src/fixtures/base-test";
import { MessagePage } from "../../src/pages/MessagePage";

test.describe('Message Page', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto(process.env.BASE_URL!);
    });

    test('TC01 - Alert message', async ({ inform }) => {
        await inform.clickMessageLink();
        await inform.clickAlertButton();

    });
    test('TC02 - Confirm message', async ({ inform }) => {
        await inform.clickMessageLink();
        await inform.clickConfirmButton();
    });
    test('TC03 - Prompt message', async ({ inform }) => {
        await inform.clickMessageLink();
        await inform.clickPromptButton();
    });
});