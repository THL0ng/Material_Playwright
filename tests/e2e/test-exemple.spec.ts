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


   test('TC02 - Test todolist page', async ({ todolistPage }) => {
    await todolistPage.page.goto(process.env.BASE_URL!);
    await todolistPage.clickLesson3();

    await todolistPage.fillTask('Task 1');
    await todolistPage.clickAddTask();
    await todolistPage.clickDeleteTask();
   });

   test('TC03 - Test draganddrop page', async ({ draganddropPage }) => {
    await draganddropPage.page.goto(process.env.BASE_URL!);
    await draganddropPage.clickLesson5();
    
    await draganddropPage.clickDragandDrop();
   });




});