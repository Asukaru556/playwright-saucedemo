import { Page } from '@playwright/test';

export class CatalogPage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async openProduct(name: string) {
      await this.page.getByText(name).click();
    }
}