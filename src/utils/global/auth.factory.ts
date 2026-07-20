import { Page, expect } from '@playwright/test';

export class AuthFactory {


    //-------------------------------------------------------------------------------------
    // Generic Page Load / Login Page Check (Chỉ truyền URL để kiểm tra trang hiển thị)
    //-------------------------------------------------------------------------------------
    static async openPage(page: Page, url: string, expectedLocator: string = "body") {        
        await page.goto(url);
        // Kiểm tra phần tử trên trang login xuất hiện thành công
        await expect(page.locator(expectedLocator)).toBeVisible({ timeout: 5000 });
        console.log(`>>> [AUTH FACTORY]: Đã truy cập và verify thành công trang tại ${url}`);
    }




    //-------------------------------------------------------------------------------------
    // Basic Authentication
    //-------------------------------------------------------------------------------------
    static async basicAuth(page: Page, user: string, pass: string) {
        const credentials = Buffer.from(`${user}:${pass}`).toString('base64');
        await page.setExtraHTTPHeaders({ 'Authorization': `Basic ${credentials}` });
    }


    //-------------------------------------------------------------------------------------
    // JWT Authentication
    //-------------------------------------------------------------------------------------
    static async jwtAuth(page: Page, loginUrl: string, data: any, tokenField: string = 'token') {
        const response = await page.request.post(loginUrl, { data });
        expect(response.ok(), 'JWT Login failed').toBeTruthy();
        
        const body = await response.json();
        // Bạn có thể dễ dàng sửa tên field 'token' ở đây khi đổi project
        const token = body[tokenField]; 
        
        await page.setExtraHTTPHeaders({ 'Authorization': `Bearer ${token}` });
    }


    //-------------------------------------------------------------------------------------
    // Session Authentication
    //-------------------------------------------------------------------------------------
    static async sessionAuth(page: Page, loginUrl: string, data: any, isForm: boolean = false) {
        const options = isForm ? { form: data } : { data };
        const response = await page.request.post(loginUrl, options);
        expect(response.ok(), 'Session Login failed').toBeTruthy();
    }


    //-------------------------------------------------------------------------------------
    // Verify Authentication
    //-------------------------------------------------------------------------------------
    static async verify(page: Page, url: string, locator: string) {
        await page.goto(url);
        await expect(page.locator(locator)).toBeVisible({ timeout: 5000 });
        console.log(`>>> [AUTH FACTORY]: Xác thực thành công tại ${url}`);
    }

    
    static async verifyApi(page: Page, url: string, expectedMessage: string) {
        const response = await page.request.get(url);
        expect(response.ok(), 'Verify API failed').toBeTruthy();

        const body = await response.json();
        expect(body.message).toBe(expectedMessage);
        console.log(`>>> [AUTH FACTORY]: API Verified: ${body.message}`);
    }


    

}