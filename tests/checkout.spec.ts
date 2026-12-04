import { test, expect } from '../fixtures/pages';

test.describe('Оформление заказа @smoke', () => {

    test.beforeEach(async ({ loginPage,catalogPage,productPage, cartPage, page }) => {
        await loginPage.login('standard_user', 'secret_sauce');
        await expect(page).toHaveURL('/inventory.html');
        await catalogPage.openProduct('Sauce Labs Backpack');
        await productPage.addToCart();
        await expect(productPage.removeButton).toHaveText('Remove');
        await productPage.goToBasket();
        await expect(cartPage.page).toHaveURL('/cart.html');
        await expect(cartPage.itemName).toHaveText('Sauce Labs Backpack');
        await cartPage.checkout();
    });

    test('форма оформления заказа', async ({ checkoutPage }) => {

    await expect(checkoutPage.page).toHaveURL('/checkout-step-one.html');
    await checkoutPage.fillCheckoutForm('John', 'Doe', '12345');
    await checkoutPage.continueCheckout();

    await expect(checkoutPage.page).toHaveURL('/checkout-step-two.html');
    await checkoutPage.finishCheckout();
    await expect(checkoutPage.page).toHaveURL('/checkout-complete.html');
    await expect(checkoutPage.page.getByText('Thank you for your order!')).toBeVisible();
    });
});