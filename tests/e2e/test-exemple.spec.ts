import { test, expect } from '../../src/fixtures/base-test';

test.describe('Register Page', () => {
  test('TC01 - Test register page', async ({ registerPage }) => {
    await registerPage.page.goto(process.env.BASE_URL!);
    await registerPage.clickLession1();


    await registerPage.fillUsernameoremail();
    await registerPage.fillPassword(); 
    await registerPage.selectGender();
    await registerPage.selectInterest();
    await registerPage.selectCountry();
    await registerPage.uploadProfilePicture();
   });
});