import { BasePage } from "../base/BasePage";
import { Locator, Page, Dialog } from "@playwright/test";

export class MessagePage extends BasePage {
    readonly lesson7Link: Locator;
    readonly alertButton: Locator;
    readonly confirmButton: Locator;
    readonly promptButton: Locator;

    constructor(page: Page) {
        super(page);


        this.lesson7Link = page.getByRole('link', { name: 'Bài học 7: Hiển thị alert, confirm, prompt' })
        this.alertButton = page.getByRole('button', { name: 'Hiển Thị Alert' })
        this.confirmButton = page.getByRole('button', { name: 'Hiển Thị Confirm' })
        this.promptButton = page.getByRole('button', { name: 'Hiển Thị Prompt' })
    }
    
    async clickMessageLink() {
        await this.click(this.lesson7Link, 'Click lesson 7: Hiển thị alert, confirm, prompt');
    }



    async clickAlertButton() {
        await this.handleDialog(true);
        await this.click(this.alertButton, 'Click alert button');
    }

    async clickConfirmButton() {
        await this.handleDialog(false);
        await this.click(this.confirmButton, 'Click confirm button');
    }
    
    async clickPromptButton() {
        await this.handleDialog(true, 'Playwright Automtaion');
        await this.click(this.promptButton, 'Click prompt button');
    }


}
