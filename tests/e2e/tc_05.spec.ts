import { test } from "../../src/fixtures/base-test";
import { OTPPage } from "../../src/pages/OTP_Page";

test.describe('OTP Page', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(process.env.BASE_URL!);
    });

    test('TC01 - Create and input OTP', async ({ OTP }) => {
        await OTP.clickOTPLink();
        await OTP.createAndInputOTP();
        await OTP.enterName();
        await OTP.clickSubmitButton();
    });
});``