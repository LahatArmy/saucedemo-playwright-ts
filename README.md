# SauceDemo E2E Test Automation (Playwright + TypeScript)

[![Playwright End-to-End Tests](https://github.com/LahatArmy/saucedemo-playwright-ts/actions/workflows/playwright.yml/badge.svg)](https://github.com/LahatArmy/saucedemo-playwright-ts/actions/workflows/playwright.yml)

Automated end-to-end UI testing suite for [SauceDemo](https://www.saucedemo.com/) built with **Playwright** and **TypeScript**

## Project Architecture

```text
├── .github/workflows/
│   └── playwright.yml        # CI/CD pipeline configuration
├── data/
│   ├── checkoutData.ts       # Typed test data for end-to-end order flow
│   └── loginData.json        # External JSON test cases for data-driven login 
├── pages/
│   ├── CartPage.ts           # Page Object for shopping cart interactions
│   ├── CheckoutPage.ts       # Page Object for shipping form & order completion
│   ├── InventoryPage.ts      # Page Object for product catalog & cart badge 
│   └── LoginPage.ts          # Page Object for authentication & alert 
├── tests/
│   ├── checkout.spec.ts      # Full E2E purchase flow test
│   ├── inventory.spec.ts     # Single & multiple product cart tests
│   └── login.spec.ts         # Data-driven positive & negative login scenarios
└── playwright.config.ts      # Playwright test runner configuration