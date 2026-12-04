import { Page, Locator } from '@playwright/test';

export class ProductPage {
    readonly page: Page
    readonly addToCartButton: Locator
    readonly basketButton: Locator
    readonly removeButton: Locator
    readonly continueButton: Locator

    constructor(page: Page) {
        this.page = page;
        this.addToCartButton = page.getByTestId('add-to-cart');
        this.basketButton = page.getByTestId('shopping-cart-link');
        this.removeButton = page.getByTestId('remove');
        this.continueButton = page.getByTestId('continue');
    }

    async addToCart() {
        await this.addToCartButton.click();
    }

    async removeFromCart() {
        await this.removeButton.click();
    }

    async goToBasket() {
        await this.basketButton.click();
    }

}