import { Page, Locator } from '@playwright/test';

export class CheckoutPage {
    readonly page: Page
    readonly firstNameInput: Locator
    readonly lastNameInput: Locator
    readonly postalCodeInput: Locator
    readonly finishButton: Locator
    readonly continueButton: Locator
    readonly errorMessage: Locator;
    

    constructor(page: Page) {
        this.page = page;
        this.firstNameInput = page.getByTestId('firstName');
        this.lastNameInput = page.getByTestId('lastName');
        this.postalCodeInput = page.getByTestId('postalCode');
        this.finishButton = page.getByTestId('finish');
        this.continueButton = page.getByTestId('continue');
        this.errorMessage = page.getByTestId('error');
    }

    async fillCheckoutForm(firstName: string, lastName: string, postalCode: string) {
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.postalCodeInput.fill(postalCode);
    }
    async finishCheckout() {
        await this.finishButton.click();
    }
    async continueCheckout() {
        await this.continueButton.click();
    }
    
}