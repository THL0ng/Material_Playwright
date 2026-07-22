import { test, expect} from '../../src/fixtures/base-test';

test.describe('Open New Tab Page', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto(process.env.BASE_URL!);
    });

    test('TC01 - Test open new tab page', async ({ openNewTab }) => {
        await openNewTab.clickOpenNewTab(); 

        const newTab = await openNewTab.clickAndGetNewTab();
        
        await expect(newTab).toHaveTitle('Example Domain');
       
    });

    test('TC02 - Test DOM disappear fast ', async ({ openNewTab }) => {
        await openNewTab.clickDOMDisappearLink();
        await openNewTab.fillInputText('Test DOM disappear');
        
        await openNewTab.clickButton();
        debugger;
        await openNewTab.expectTextMessage();
    });


    // Xử lý Dom biến mất nhanh bằng codegen. CLick nhanh vào mess trước khi nó biến mất sẽ lấy dc locator của message.





});