import { test, expect } from '../fixtures/testFixtures';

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