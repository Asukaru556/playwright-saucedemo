# Автотесты на Playwright и TypeScript

Учебный проект: UI, e2e и API-тесты.

## Что проверяется

**UI ([saucedemo.com](https://www.saucedemo.com))**
- успешный вход
- вход с неверным паролем
- e2e: покупка товара от входа до подтверждения заказа

**API ([jsonplaceholder.typicode.com](https://jsonplaceholder.typicode.com))**
- GET существующего поста: статус 200 и тело ответа
- GET несуществующего поста: статус 404
- POST создания поста: статус 201 и тело ответа

## Что использовано
- Playwright, TypeScript
- Page Object
- кастомные фикстуры

## Структура
- `pages/` — Page Object классы
- `fixtures/` — фикстуры страниц
- `tests/` — тесты

## Запуск
```bash
npm ci
npx playwright install
npx playwright test
npx playwright show-report
```

Только API-тесты:
```bash
npx playwright test api.spec.ts
```
