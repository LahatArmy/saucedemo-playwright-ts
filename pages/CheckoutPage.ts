import {Page, Locator, expect} from '@playwright/test';
import { CustomerInfo } from '../data/checkoutData';

export class CheckoutPage {
    readonly page: Page;
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly postalCodeInput: Locator;
    readonly continueButton: Locator;
    readonly finishButton: Locator;
    readonly completeHeader: Locator;

    constructor(page: Page) {
        this.page = page;
        this.firstNameInput = page.getByPlaceholder('First Name');
        this.lastNameInput = page.getByPlaceholder('Last Name');
        this.postalCodeInput = page.getByPlaceholder('Zip/Postal Code');
        this.continueButton = page.getByRole('button', { name: 'Continue' });
        this.finishButton = page.getByRole('button', { name: 'Finish' });
        this.completeHeader =  page.locator('[data-test="complete-header"]');
    }

    async fillShippingDetails(customer: CustomerInfo): Promise<void> {
        await this.firstNameInput.fill(customer.firstName);
        await this.lastNameInput.fill(customer.lastName);
        await this.postalCodeInput.fill(customer.postalCode);
        await this.continueButton.click();
    }
    
    async finishOrder(): Promise<void> {
        await this.finishButton.click();
    }

    async verifyOrderComplete(expectedMessage: string): Promise<void> {
        await expect(this.page).toHaveURL('https://www.saucedemo.com/checkout-complete.html');
        await expect(this.completeHeader).toHaveText(expectedMessage);
    }

}

