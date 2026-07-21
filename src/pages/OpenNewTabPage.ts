import { BasePage } from "../base/BasePage";
import { expect, Locator, Page } from "@playwright/test";

export class OpenNewTabPage extends BasePage {
    readonly newTabLink: Locator;
    readonly newTabTitle: Locator;

    readonly DOMDisappearLink: Locator;
    readonly inputText: Locator;
    readonly button: Locator;
    readonly getTextMessage: Locator;


    constructor(page: Page) {
        super(page);
        this.newTabLink = page.getByRole('link', { name: 'Bài học 1: Mở trang ở tab mới' })
        this.newTabTitle = page.getByRole('link', { name: 'Truy cập Example 1' })
        
        
        
        
        this.DOMDisappearLink = page.getByRole('link', { name: 'Bài học 3: Thực hành DOM biến mất nhanh' })
        this.inputText = page.getByRole('textbox', { name: 'Nhập công việc mới' })
        this.button = page.getByRole('button', { name: 'Thêm công việc' })
        this.getTextMessage= page.getByText('Thêm công việc thành công!');


    }





    async clickOpenNewTab() {
        await this.click(this.newTabLink, 'Click lesson_01: Open new tab');
    }

    async clickAndGetNewTab(): Promise<Page> {
        // Lấy context từ page hiện tại 
        const context = this.page.context();

        // Dùng Promise.all để bắt sự kiện mở tab mới cùng lúc với hành động click
        const [newPage] = await Promise.all([
            context.waitForEvent('page'),
            this.click(this.newTabTitle, 'Click to open Example 1 in new tab')
        ]);

        // Chờ tab mới load xong cấu trúc trang
        await newPage.waitForLoadState('domcontentloaded');
        return newPage;
    }

    async clickDOMDisappearLink(){
        await this.click(this.DOMDisappearLink, 'Click lesson_03: DOM disappear');
    }
    async fillInputText(text: string){
        await this.fillField(this.inputText, text, 'Nhập công việc mới');
    }
    async clickButton() {
        await this.click(this.button, 'Click button');
    }

    async expectTextMessage() {
        await expect(this.getTextMessage).toBeVisible();
    }

}