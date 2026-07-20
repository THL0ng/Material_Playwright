import { BasePage } from "../base/BasePage";
import { Locator, Page } from "@playwright/test";

export class DragandDropPage extends BasePage {
    readonly drag: Locator;
    readonly drop: Locator;
    readonly lesson5: Locator;

    constructor(page: Page) {
        super(page);
        this.drag = page.locator('#piece-1')
        this.drop = page.locator(`//div[@data-piece='4']`)
        this.lesson5 = page.getByRole('link', { name: 'Bài học 5: Puzzle drag and drop game' })
    }

    async clickDragandDrop() {
        await this.drag.dragTo(this.drop);
    }

    async clickLesson5() {
        await this.click(this.lesson5, 'Lesson 5');
    }
}