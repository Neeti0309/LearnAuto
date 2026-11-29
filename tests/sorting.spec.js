import  { test, expect } from '../fixtures/testFixtures.js';
import loginData from '../testData/loginData.json';
import sortingData from '../testData/sortingData.json';

test.describe('Sorting Test', () => {
    test.beforeEach(async ({ loginPage, homePage }) => {
        await loginPage.page.goto('/');
        await loginPage.login(loginData[0].username, loginData[0].password);
        await expect(homePage.inventoryContainer).toBeVisible();
    });

    sortingData.forEach((data) => {

        test(`Sorting - ${data.scenario} @sorting`, async ({ homePage }) => {   

            await homePage.sortProducts(data.option);

            await expect.poll(async () => {
                const prices = (await homePage.itemPrice.allTextContents())
                    .map(text => parseFloat(text.replace('$', '')));
                const sorted = [...prices].sort((a, b) =>
                    data.direction === 'asc' ? a - b : b - a
                );
                return JSON.stringify(prices) === JSON.stringify(sorted);
            }).toBe(true);
        });

    });

});