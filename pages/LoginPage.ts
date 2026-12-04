import { Page, Locator } from '@playwright/test';

export class LoginPage {
    readonly page: Page;
    readonly loginInput: Locator
    readonly passwordInput: Locator;
    readonly submitButton: Locator;
    readonly errorMessage: Locator;

    constructor(page: Page) {
        this.page = page;
        this.loginInput = page.getByTestId('username');
        this.passwordInput = page.getByTestId('password');
        this.submitButton = page.getByRole('button', { name: 'Login' });
        this.errorMessage = page.getByTestId('error');
    }

    async goto() {
        await this.page.goto('/');
    }

    async login(username: string, password: string) {
        await this.loginInput.fill(username);
        await this.passwordInput.fill(password);
        await this.submitButton.click();
    }
}