import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { checkoutTestData } from '../data/checkoutData';

test.describe('Checkout Flow', () => {

    test('User can complete full checkout process', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const inventoryPage = new InventoryPage(page);
        const cartPage = new CartPage(page);
        const checkoutPage = new CheckoutPage(page);

        //Login
        await loginPage.init();
        await loginPage.login('standard_user', 'secret_sauce');
        console.log('Logged in successfully');

        //Add products to cart
        await inventoryPage.addMultipleProductsToCart(checkoutTestData.products);
        await inventoryPage.goTocart();
        console.log('Products added to cart successfully');

        //Verify products in cart and proceed to checkout
        for (const product of checkoutTestData.products) {
            await cartPage.verifyProductInCart(product);
        }
        await cartPage.proceedToCheckout();
        console.log('Proceeded to checkout successfully');

        //fill shipping details 
        await checkoutPage.fillShippingDetails(checkoutTestData.customer);
        await checkoutPage.finishOrder();
        console.log('filled shipping details and finished order successfully');

        //Verify order completion
        await checkoutPage.verifyOrderComplete(checkoutTestData.expectedConfirmation);
        console.log('Checkout process completed successfully');
    });

});
