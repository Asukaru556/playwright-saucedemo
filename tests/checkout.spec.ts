import { test, expect } from '../fixtures/pages';

test.describe('Оформление заказа', () => {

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

    test('Успешное оформление заказа @smoke', async ({ checkoutPage }) => {

        await expect(checkoutPage.page).toHaveURL('/checkout-step-one.html');
        await checkoutPage.fillCheckoutForm('John', 'Doe', '12345');
        await checkoutPage.continueCheckout();

        await expect(checkoutPage.page).toHaveURL('/checkout-step-two.html');
        await checkoutPage.finishCheckout();
        await expect(checkoutPage.page).toHaveURL('/checkout-complete.html');
        await expect(checkoutPage.page.getByText('Thank you for your order!')).toBeVisible();
    });

    test('Пустое имя @negative', async ({ checkoutPage }) => {
        await checkoutPage.fillCheckoutForm('', 'Doe', '12345');
        await checkoutPage.continueCheckout();
        await expect(checkoutPage.errorMessage).toContainText('First Name is required');
    });

    test('Пустая фамилия @negative', async ({ checkoutPage }) => {
        await checkoutPage.fillCheckoutForm('John', '', '12345');
        await checkoutPage.continueCheckout();
        await expect(checkoutPage.errorMessage).toContainText('Last Name is required');
    });

    test('Пустой индекс @negative', async ({ checkoutPage }) => {
        await checkoutPage.fillCheckoutForm('John', 'Doe', '');
        await checkoutPage.continueCheckout();
        await expect(checkoutPage.errorMessage).toContainText('Postal Code is required');
    });
});