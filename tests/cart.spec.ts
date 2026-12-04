import { test, expect } from '../fixtures/pages';

test.describe('Корзина', () => {

    test.beforeEach(async ({ loginPage, page }) => {
        await loginPage.login('standard_user', 'secret_sauce');
        await expect(page).toHaveURL('/inventory.html');
    });

    test('Добавление товара в корзину @smoke', async ({ catalogPage, productPage }) => {
        await catalogPage.openProduct('Sauce Labs Backpack');
        await productPage.addToCart();
        await expect(productPage.removeButton).toHaveText('Remove');
    });

    test('Удаление товара из корзины @smoke', async ({ catalogPage, productPage, cartPage }) => {
        await catalogPage.openProduct('Sauce Labs Backpack');
        await productPage.addToCart();
        await productPage.goToBasket();
        await cartPage.removeFromCart();
        await expect(cartPage.itemName).not.toBeVisible();
    });

});