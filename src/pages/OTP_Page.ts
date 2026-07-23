import { BasePage } from "../base/BasePage";
import { Locator, Page } from "@playwright/test";
import * as OTPAuth from 'otpauth';


export class OTPPage extends BasePage {
    readonly OTP_Link: Locator;
    readonly nameForm: Locator;
    readonly OTP_Form: Locator;
    readonly submitButton: Locator;




    constructor(page: Page) {
        super(page);
        this.OTP_Link = page.getByRole('link', { name: 'Bài học 12: Xử lý TOTP' })
        this.nameForm = page.getByRole('textbox', { name: 'Tên bạn:' })
        this.OTP_Form = page.getByRole('textbox', { name: 'Mã TOTP:' })
        this.submitButton = page.getByRole('button', { name: 'Xác nhận' })



    }

    async clickOTPLink() {
        await this.click(this.OTP_Link, 'Click OTP link');
    }

    async createAndInputOTP() {
        const secretKey = "XSVI3RJSWK6KQC3AOKETUE7YL7ETRABT4WTJFABAOUU2DUZSTARHX2QJIRCTUAV5SUEZJSOUKHDDVFA53VZ5FOTPMIEPIFOYUTQWU2A";

        // Tạo mã TOTP trực tiếp
        let totp = new OTPAuth.TOTP({
            secret: secretKey,
            digits: 6,
            period: 30
        });
        const code = totp.generate();

        // Tiến hành điền vào ô OTP
        await this.typeField(this.OTP_Form, code, 'OTP_Field');
    }


    async enterName() {
        await this.typeField(this.nameForm, 'Long Automation', 'FieldName');
    }

    async clickSubmitButton() {
        await this.click(this.submitButton, 'Click submit button');
    }

    async clickResetButton() {
        await this.click(this.submitButton, 'Click reset button');
    }






}