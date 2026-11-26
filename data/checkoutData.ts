export interface CustomerInfo {
    firstName: string;
    lastName: string;
    postalCode: string;
}

export interface OrderScenario {
    products: string[];
    customer: CustomerInfo;
    expectedConfirmation: string;
}

export const checkoutTestData: OrderScenario ={
    products: [
        'Sauce Labs Backpack',
        'Sauce Labs Bike Light',
    ],
    customer: {
        firstName: 'John',
        lastName: 'Doe',
        postalCode: '12345',
    },
    expectedConfirmation: 'Thank you for your order!',
};