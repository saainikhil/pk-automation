import { Before, After, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium } from 'playwright';

setDefaultTimeout(60 * 1000);

Before(async function () {
    const launchOptions = {
        headless: false,
        slowMo: 0,
        args: [
            '--no-sandbox',
            '--disable-setuid-sandbox',
            '--disable-dev-shm-usage',
            '--disable-gpu',
            '--disable-software-rasterizer',
            '--disable-background-networking',
            '--disable-features=Translate,BackForwardCache'
        ]
    };

    for (let attempt = 1; attempt <= 2; attempt += 1) {
        try {
            this.browser = await chromium.launch(launchOptions);
            this.context = await this.browser.newContext({ ignoreHTTPSErrors: true });
            this.page = await this.context.newPage();
            return;
        } catch (error) {
            if (this.browser) {
                try {
                    await this.browser.close();
                } catch (cleanupError) {
                    // Ignore cleanup errors and retry.
                }
            }

            if (attempt === 2) {
                throw error;
            }

            await new Promise((resolve) => setTimeout(resolve, 1000));
        }
    }
});
After(async function (scenario) {
    try {
        if (scenario.result?.status === 'FAILED' && this.page) {
            try {
                await this.page.screenshot({
                    path: `tests/screenshots/${scenario.pickle.name}.png`,
                    fullPage: true
                });
            } catch (screenshotError) {
                // Ignore screenshot failures from an already-closed browser.
            }
        }
    } finally {
        try {
            if (this.page) {
                await this.page.close();
            }
        } catch (pageError) {
            // Ignore closing errors from an already-closed page.
        }

        try {
            if (this.context) {
                await this.context.close();
            }
        } catch (contextError) {
            // Ignore closing errors from an already-closed context.
        }

        try {
            if (this.browser) {
                await this.browser.close();
            }
        } catch (browserError) {
            // Ignore closing errors from an already-closed browser.
        }
    }
});