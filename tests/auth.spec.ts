import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { CatalogPage } from '../pages/CatalogPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { ProductPage } from '../pages/ProductPage';
import { CartPage } from '../pages/CartPage';

test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
});

test('Успешный вход в систему', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(loginPage.page).toHaveURL('/inventory.html');
});


test('Неуспешный вход в систему', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login('standard_user', '123456');
    await expect(loginPage.errorMessage).toContainText('Username and password do not match');
});

test('e2e - Покупка товара', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login('standard_user', 'secret_sauce');

    const catalogPage = new CatalogPage(page);
    await expect(catalogPage.page).toHaveURL('/inventory.html');
    await catalogPage.openProduct('Sauce Labs Backpack');
    await (catalogPage.page.getByText('Sauce Labs Backpack')).click();
    await expect(page).toHaveURL(/inventory-item\.html/);

    const cardPage = new ProductPage(page);
    await cardPage.addToCartButton.click();
    await expect(cardPage.removeButton).toHaveText('Remove');
    await cardPage.goToBasket();

    const cartPage = new CartPage(page);
    await expect(cartPage.page).toHaveURL('/cart.html');
    await expect(cartPage.page.getByText('Sauce Labs Backpack')).toBeVisible();
    await expect(cartPage.page.getByTestId('checkout')).toBeVisible();
    await cartPage.checkout();
    

    const checkoutPage = new CheckoutPage(page);
    await expect(checkoutPage.page).toHaveURL('/checkout-step-one.html');
    await checkoutPage.fillCheckoutForm('John', 'Doe', '12345');
    await checkoutPage.continueCheckout();

    await expect(checkoutPage.page).toHaveURL('/checkout-step-two.html');
    await checkoutPage.finishCheckout();

    await expect(checkoutPage.page).toHaveURL('/checkout-complete.html');
    await expect(checkoutPage.page.getByText('Thank you for your order!')).toBeVisible();

});