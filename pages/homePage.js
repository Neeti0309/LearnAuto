export class HomePage { 

    constructor(page) { //Constructor → defines/stores the page locators.
        this.page = page; //page is the parameter/ variable
        this.inventoryContainer = page.locator('.inventory_container'); //inventoryContainer is the element/label on the web page
        this.productSortContainer = page.locator('.product_sort_container'); //productSortContainer is the element/label on the web page
        this.itemPrice = page.locator('[data-test="inventory-item-price"]'); //sortPrices is the element/label on the web page
        this.cartLink = page.locator('.shopping_cart_link'); //cartLink is the element/label on the web page
        this.addBackpackToCart= page.locator('[data-test="add-to-cart-sauce-labs-backpack"]'); //addBackpackToCart is the element/label on the web page
        this.addBikeLightToCart= page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]'); //addBikeLightToCart is the element/label on the web page
        this.openMenuButton = page.locator('#react-burger-menu-btn'); //openMenuButton is the element/label on the web page
        this.logoutLink = page.locator('[data-test="logout-sidebar-link"]'); //logoutLink is the element/label on the web page
        this.removeBackpackFromCart = page.getByTestId('remove-sauce-labs-backpack'); //removeBackpackFromCart is the element/label on the web page
    }

    async sortProducts(sortOption) { //sortOption is the parameter/ variable
        await this.productSortContainer.selectOption(sortOption); //productSortContainer is the element/label on the web page
    }

    async openCart() {      //click on the cart link to open the cart page
        await this.cartLink.click(); //cartLink is the element/label on the web page
    }

    /*async firstItemAddToCart() {    //click on the "Add to Cart" button for the first item in the inventory list
        await this.addBackpackToCart.click();   //addBackpackToCart is the element/label on the web page
    }*/

    /*async addBikeLightToCart_() {
        await this.addBikeLightToCart.click();
    }*/

    async logout() { //click on the logout link to log out of the application
        await this.openMenuButton.click(); //openMenuButton is the element/label on the web page
        await this.logoutLink.click(); //logoutLink is the element/label on the web page
    }
}