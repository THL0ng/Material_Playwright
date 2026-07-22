import { BasePage } from "../base/BasePage";
import { Locator, Page } from "@playwright/test";

export class DetectUserPage extends BasePage {
    readonly detectUserLink: Locator;

    constructor(page: Page) {
        super(page);

        this.detectUserLink = page.getByRole('link', { name: 'Bài học 4: Detect user agent' })
    }

    async clickDetectUserLink() {
        await this.click(this.detectUserLink, 'Click lesson 6: Detect User Presence');
    }
    


}