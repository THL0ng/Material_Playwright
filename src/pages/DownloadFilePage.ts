import { BasePage } from "../base/BasePage";
import { Download, Locator, Page } from "@playwright/test";


export class DownloadFilePage extends BasePage {
    readonly fileLink: Locator;


    //----------------------------------------------------------------------------------------------------------------------
    // Simple File Download
    //----------------------------------------------------------------------------------------------------------------------
    readonly fileDocx: Locator;
    readonly fileXlsx: Locator;
    readonly fileZip: Locator;
    //----------------------------------------------------------------------------------------------------------------------
    // Process Bar Download
    //----------------------------------------------------------------------------------------------------------------------
    readonly progressBarButton: Locator;
   




    constructor(page: Page) {

        super(page);
        this.fileLink = page.getByRole('link', { name: 'Bài học 15: Download file (progress, batch, authentication)' })
        this.fileDocx = page.getByRole('button', { name: 'Download DOCX' })
        this.fileXlsx = page.getByRole('button', { name: 'Download Excel' })
        this.fileZip = page.getByRole('button', { name: 'Download Zip' })
        this.progressBarButton = page.getByRole('button', { name: 'Download Large File (50MB)' })
    }

    async clickDownloadLink() {
        await this.click(this.fileLink, 'click download link');
    }

    async downloadDocxFile(): Promise<Download> {
        return await this.downloadFile(async () => {
            await this.fileDocx.click();
        });
    }

    async downloadExcelFile(): Promise<Download> {
        return await this.downloadFile(async () => {
            await this.fileXlsx.click();
        });
    }

    async downloadZipFile(): Promise<Download> {
        return await this.downloadFile(async () => {
            await this.fileZip.click();
        });
    }

    async downloadLargeFile(): Promise<Download> {
        // Vì là file lớn (50MB), ta có thể tăng timeout riêng lên 30 giây
        return await this.downloadFile(
            async () => {
                await this.progressBarButton.click();
            },
            { timeout: 50000 } 
        );
    }
}
