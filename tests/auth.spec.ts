import { test, expect } from '../fixtures/pages';

test.describe('Авторизация @smoke', () => {

    test('Успешный вход в систему', async ({ loginPage, page }) => {
        await loginPage.login('standard_user', 'secret_sauce');
        await expect(page).toHaveURL('/inventory.html');
    });

    test('Неуспешный вход в систему', async ({ loginPage }) => {
        await loginPage.login('standard_user', '123456');
        await expect(loginPage.errorMessage).toContainText('Username and password do not match');
    });

});