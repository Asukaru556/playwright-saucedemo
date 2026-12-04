import { Page, Locator } from '@playwright/test';

export class CartPage {
    readonly page: Page
    readonly basketButton: Locator
    readonly removeButton: Locator
    readonly continueButton: Locator
    readonly checkoutButton: Locator
    readonly itemName: Locator
    readonly removeFromCartButton: Locator

    constructor(page: Page) {
        this.page = page;
        this.basketButton = page.getByTestId('shopping-cart-link');
        this.removeButton = page.getByTestId('remove');
        this.continueButton = page.getByTestId('continue');
        this.checkoutButton = page.getByTestId('checkout');
        this.itemName = page.getByTestId('inventory-item-name');
        this.removeFromCartButton = page.getByTestId('remove-sauce-labs-backpack');
    }

    async removeFromCart() {
        await this.removeFromCartButton.click();
    }

    async goToCart() {
        await this.basketButton.click();
    }

    async checkout() {
        await this.checkoutButton.click();
    }
    
}