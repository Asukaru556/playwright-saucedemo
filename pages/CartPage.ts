import { Page, Locator } from '@playwright/test';

export class CartPage {
    readonly page: Page
    readonly basketButton: Locator
    readonly removeButton: Locator
    readonly continueButton: Locator
    readonly checkoutButton: Locator

    constructor(page: Page) {
        this.page = page;
        this.basketButton = page.getByTestId('shopping-cart-link');
        this.removeButton = page.getByTestId('remove');
        this.continueButton = page.getByTestId('continue');
        this.checkoutButton = page.getByTestId('checkout');
    }

    async removeFromCart() {
        await this.removeButton.click();
    }

    async goToBasket() {
        await this.basketButton.click();
    }

    async checkout() {
        await this.checkoutButton.click();
    }
    
}