import { Page } from '@playwright/test';
import { BasePage } from './base.page';

export class InventoryPage extends BasePage {

    private inventoryItem = '.inventory_item';
    private addToCartButton = '.btn_inventory';

    constructor(page: Page) {
        super(page);
    }

    async addFirstItemToCart() {
        // Adds first product to cart

        await this.page.locator(this.addToCartButton).first().click();
        // locator() → Playwright powerful selector engine
        // first() → selects first matched element
    }

    async getItemCount(): Promise<number> {
        // Returns number of products

        return await this.page.locator(this.inventoryItem).count();
        // count() → returns number of matching elements
    }
}