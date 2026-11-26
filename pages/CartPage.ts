import {Page, Locator, expect} from '@playwright/test';

export class CartPage {
    readonly page: Page;
    readonly checkoutButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.checkoutButton = page.locator('[data-test="checkout"]');
    }

    async verifyProductInCart(productName: string): Promise<void> {
        const cartItem = this.page.locator('.cart_item').filter({ hasText: productName });
        await expect(cartItem).toBeVisible();
    }

    async proceedToCheckout(): Promise<void> {
        await this.checkoutButton.click();
    }
}