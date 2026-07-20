import { BasePage } from "../base/BasePage";
import { Locator, Page } from "@playwright/test";

export class TodolistPage extends BasePage {
    readonly addTask: Locator;
    readonly task: Locator;
    readonly lesson3: Locator;
    readonly deleteTask: Locator;

    constructor(page: Page) {
        super(page);
        this.lesson3 = page.getByRole('link', { name: 'Bài học 3: Todo page' })
        this.addTask = page.getByRole('button', { name: 'Add Task', exact: true })
        this.task = page.getByRole('textbox', { name: 'Enter a new task' })
        this.deleteTask = page.getByRole('button', { name: 'Delete' })

    }


    async clickLesson3() {
        await this.click(this.lesson3, 'Lesson 3');
    }


    async fillTask(task: string) {
        for(let i = 0; i <= 10; i++) {
            await this.fillField(this.task, task, 'Long task ' + i);
            await this.clickAddTask();
        }
    }


    async clickAddTask() {
        await this.click(this.addTask, 'Add Task');
    }

    async clickDeleteTask(index: number = 0): Promise<void> {
        await this.handleDialog(true);
        // Chọn đúng nút Delete nằm ở dòng thứ index (ví dụ: dòng 0, dòng 1...)
        const targetDeleteBtn = this.page.getByRole('button', { name: 'Delete' }).nth(index);
        await this.click(targetDeleteBtn, 'Delete Task');
    }






}