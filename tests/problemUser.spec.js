import { test, expect } from '../fixtures/testFixtures';
import loginData from '../testData/loginData.json';
import checkoutData from '../testData/cartFillinformation.json';

    test.describe('Problem user', () => {

        test.beforeEach(async ({ loginPage, homePage }) => {
        const user = loginData.find(u => u.username === 'problem_user');
        await loginPage.page.goto('/');
        await loginPage.login(user.username, user.password);
        await expect(homePage.inventoryContainer).toBeVisible();
    });
    

    test('problem user sorting should work @regression', async ({ loginPage, homePage }) => {
        test.fail(true, 'This test is expected to fail because the problem user has a known issue with sorting functionality.');

        const user = loginData.find(user => user.username === 'problem_user');
        await loginPage.page.goto('/');
        await loginPage.login(user.username, user.password);
        await expect(homePage.inventoryContainer).toBeVisible();
        await homePage.sortProducts('lohi');
        
        await expect.poll(homePage.itemPrice, async (prices) => {
            const priceValues = await Promise.all(prices.map(async (price) => {
                const text = await price.textContent();
                return parseFloat(text.replace('$', ''));
            }));
            const sortedPrices = [...priceValues].sort((a, b) => a - b);
            return JSON.stringify(priceValues) === JSON.stringify(sortedPrices);
        }, { timeout: 5000, message: 'Prices are not sorted in ascending order' }).toBe (true);
    });

    test('checkout typing text fileds should work @regression', async ({ loginPage, homePage, cartPage, checkoutStepOnePage }) => {
        test.fail(true, 'This test is expected to fail because the problem user has a known issue with typing in checkout fields.');
        
        const user = loginData.find(user => user.username === 'problem_user');
        await loginPage.page.goto('/');
        await loginPage.login(user.username, user.password);
        await expect(homePage.inventoryContainer).toBeVisible();
        await homePage.addBackpackToCart.click();
        await homePage.openCart();
        await expect(cartPage.page).toHaveURL(/.*\/cart\.html/);
        await cartPage.clickCheckout();
        await checkoutStepOnePage.fillInformation(checkoutData[0].firstName, checkoutData[0].lastName, checkoutData[0].postalCode);
        await expect(checkoutStepOnePage.firstName).toHaveText('firstName');
        await expect(checkoutStepOnePage.lastName).toHaveText('lastName');
        await expect(checkoutStepOnePage.postalCode).toHaveText('postalCode');
        await checkoutStepOnePage.clickContinue();
    });

    test('remove from cart should work @regression', async ({ loginPage, homePage, cartPage }) => {
        test.fail(true, 'This test is expected to fail because the problem user has a known issue with removing items from the cart.');

        await homePage.addBackpackToCart.click();
        await expect(homePage.cartLink).toHaveText('1');
        await homePage.removeBackpackFromCart.click();
        await expect(homePage.cartLink).toBeHidden();
    });

});