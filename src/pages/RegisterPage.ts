import { BasePage } from "@base/BasePage";
import { Locator, Page } from "@playwright/test";
import path from 'path';

export class RegisterPage extends BasePage {  
  // 1. Khai báo thuộc tính ở đây (phạm vi toàn class)
  readonly lession1_registerPage: Locator;
  readonly usernameoremail: Locator;
  readonly password: Locator;
  readonly gender: Locator;
  readonly interest: Locator;
  readonly country: Locator;
  readonly file: Locator;
 

  
  
  constructor(page: Page) {
    super(page);
    this.lession1_registerPage = page.getByRole('link', { name: 'Bài học 1: Register Page (có đủ các element)' })
    this.usernameoremail = page.getByRole('textbox', { name: 'Username:' })
    this.password = page.getByRole('textbox', { name: 'Username:' })
    this.gender = page.getByRole('radio', { name: 'Male', exact: true })
    this.interest = page.getByLabel('Interests:')
    this.country = page.getByLabel('Country:')
    this.file = page.getByLabel('Profile Picture:')
  }

  async clickLession1() {
      await this.lession1_registerPage.click();
  }

  async fillUsernameoremail() {
    await this.usernameoremail.fill("long123");
  }

  async fillPassword() {
    await this.password.fill("long123");
  }

  async selectGender() {
    await this.setCheckbox(this.gender, true, 'Male');
  }

  async selectInterest() {
    await this.selectDefaultDropdownByValue(this.interest, 'art', 'Interest');
  }

  async selectCountry() {
    await this.selectDefaultDropdownByLabel(this.country, 'Canada', 'Country');
  }

  async uploadProfilePicture(fileName: string = '01.png'): Promise<void> {
    // Trỏ từ thư mục hiện tại của file Page Object ra ngoài để bắt đúng vào thư mục tests/data/uploadFiles
    const filePath = path.join(__dirname, `../../tests/data/uploadFiles/${fileName}`);
    
    await this.uploadFile(this.file, filePath, 'Profile Picture');
}
}