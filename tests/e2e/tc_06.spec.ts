import { expect } from "@playwright/test";
import { test } from "../../src/fixtures/base-test";
import { DownloadFilePage } from "../../src/pages/DownloadFilePage";

test.describe('Download File Page', () => {
    test.beforeEach(async ({ downloadFile }) => {
        await downloadFile.page.goto(process.env.BASE_URL!);
        await downloadFile.clickDownloadLink();
    });

    test('TC01 - Download Docx File', async ({ downloadFile }) => {
        await downloadFile.downloadDocxFile();
        await expect(downloadFile.fileDocx).toBeVisible();
    });

    test('TC02 - Download Excel File', async ({ downloadFile }) => {
        await downloadFile.downloadExcelFile();
        await expect(downloadFile.fileXlsx).toBeVisible();
    });

    test('TC03 - Download Zip File', async ({ downloadFile }) => {
        await downloadFile.downloadZipFile();
        await expect(downloadFile.fileZip).toBeVisible();
    });

    test('TC04 - Download Large File', async ({ downloadFile }) => {
        await downloadFile.downloadLargeFile();
        await expect(downloadFile.progressBarButton).toBeVisible();
    });
});