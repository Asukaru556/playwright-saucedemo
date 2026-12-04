## Автотесты на Playwright и TypeScript
Учебный проект: UI, e2e и API-тесты.

## Что проверяется
**UI ([saucedemo.com](https://www.saucedemo.com))**
- вход: успешный и с неверным паролем
- оформление заказа: успешное и негативные сценарии
- корзина: добавление и удаление товара
- e2e: покупка товара от входа до подтверждения заказа

**API ([jsonplaceholder.typicode.com](https://jsonplaceholder.typicode.com))**
- GET существующего поста: статус 200 и тело ответа
- GET несуществующего поста: статус 404
- POST создания поста: статус 201 и тело ответа

## Что использовано
- Playwright, TypeScript
- Page Object
- кастомные фикстуры
- группировка тестов и теги

## Структура
- `pages/` — Page Object классы
- `fixtures/` — фикстуры страниц
- `tests/` — тесты

## Как запустить
```bash
npm install
npx playwright install
npx playwright test
```