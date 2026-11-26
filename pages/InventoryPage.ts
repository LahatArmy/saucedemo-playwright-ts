import {Page, Locator, expect} from '@playwright/test';

export class InventoryPage {
    readonly page: Page;
    readonly pageTitle: Locator;
    readonly cartBadge: Locator;
    readonly cartLink: Locator;

    constructor(page: Page) {
        this.page = page;
        this.pageTitle = page.locator('[data-test="title"]');
        this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
        this.cartLink = page.locator('[data-test="shopping-cart-link"]');
    }

    async verifyPageLoaded(): Promise<void> {
        await expect(this.page).toHaveURL('https://www.saucedemo.com/inventory.html');
        await expect(this.pageTitle).toHaveText('Products');
    }

    async addProductToCart(productName: string): Promise<void> {
        const productCard =  this.page.locator('.inventory_item').filter({ hasText:  productName});
        await productCard.getByRole('button',{name: 'Add to cart'}).click();
    }

    async addMultipleProductsToCart(productNames: string[]): Promise<void> {
        for (const name of productNames) {
            await this.addProductToCart(name);
        }
    }

    async verifyCartItemCount(expectedCount: number): Promise<void> {
        await expect(this.cartBadge).toBeVisible();
        await expect(this.cartBadge).toHaveText(expectedCount.toString());
    }

    async goTocart(): Promise<void> {
        await this.cartLink.click();
    }
}