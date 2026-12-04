import { test, expect } from '../fixtures/pages';

test('Удаление товара из корзины', async ({ loginPage, catalogPage, productPage, cartPage, page }) => {
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL('/inventory.html');

    await catalogPage.openProduct('Sauce Labs Backpack');

    await productPage.addToCart();
    await expect(productPage.removeButton).toHaveText('Remove');
    await productPage.goToBasket();

    await expect(cartPage.page).toHaveURL('/cart.html');
    await expect(cartPage.itemName).toHaveText('Sauce Labs Backpack');
    await cartPage.removeFromCart();
    await expect(cartPage.itemName).not.toBeVisible();
});

test('Добавление товара в корзину', async ({ loginPage, catalogPage, productPage, cartPage, page }) => {
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL('/inventory.html');

    await catalogPage.openProduct('Sauce Labs Backpack');

    await productPage.addToCart();
    await expect(productPage.removeButton).toHaveText('Remove');
    await productPage.goToBasket();

    await expect(cartPage.page).toHaveURL('/cart.html');
    await expect(cartPage.itemName).toHaveText('Sauce Labs Backpack');
});