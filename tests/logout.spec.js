import  { test, expect } from '../fixtures/testFixtures'; //importing the baseTest.js file from the fixtures folder
import loginData from '../testData/loginData.json'; //importing the loginData.json file from the testData folder

test.describe('Logout Test', () => { //describe block for the logout test
    test.beforeEach(async ({ loginPage, homePage }) => { //beforeEach hook to run before each test
        await loginPage.page.goto('/'); //navigate to the base URL
        await loginPage.login(loginData[0].username, loginData[0].password); //login to the application using the login method from the loginPage class
        await expect(homePage.inventoryContainer).toBeVisible(); //assert that the inventory container is visible on the home page
    });

    test('Verify after Logout return login page @logout', async ({ homePage, loginPage }) => { //test block for the logout test
        await homePage.logout(); //call the logout method from the homePage class
        await expect(loginPage.page).toHaveURL('/'); //assert that the URL is the base URL after logout
        await expect(loginPage.loginButton).toBeVisible(); //assert that the login button is visible on the login page after logout
    }); 
});