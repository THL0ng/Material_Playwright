import { BasePage } from "@base/BasePage";
import { Locator, Page } from "@playwright/test";

export class LoginPage extends BasePage {  
  // 1. Khai báo thuộc tính ở đây (phạm vi toàn class)
  readonly monalesLocator: Locator; 
  readonly clickForm: Locator;
  readonly verifyMessage: Locator;

  
  
  constructor(page: Page) {
    super(page);
    this.monalesLocator = page.locator(':text-is("Bijoux, débris et alliages dentaires")');
    this.clickForm = page.getByLabel('Recherche pour :');
    this.verifyMessage = page.getByText('Aucun produit ne correspond à votre sélection.', { exact: true })
    
  }

  async clickMonales() {
      await this.monalesLocator.click();
  }

  async clickFormAction() {
    await this.clickForm.fill('Bijoux');  
  }

  async verifyMessageAction() {
    await this.verifyMessage.isVisible();
  }






}