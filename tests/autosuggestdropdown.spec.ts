import { test, Locator, expect } from '@playwright/test';

test("autosuggest dropdown", async ({ page }) => {
    test.setTimeout(60000);

    // Dismiss the Login modal whenever it appears (initially or mid-test)
    await page.addLocatorHandler(
        page.getByRole('button', { name: '✕' }),
        async (closeBtn) => {
            await closeBtn.click();
        }
    );

    await page.goto('https://www.flipkart.com/', { waitUntil: 'domcontentloaded' });

    const searchBox = page.getByRole('textbox', { name: 'Search for Products, Brands and More' });
    await searchBox.click();
    await searchBox.pressSequentially('smart', { delay: 150 });

    // Wait for autocomplete suggestions to render
    const options: Locator = page.locator("a[href*='/search?q=']");
    await expect(options.first()).toBeVisible({ timeout: 10000 });

    // Read all suggestion texts in one atomic call so the list can't vanish mid-loop
    const allTexts = await options.allInnerTexts();
    console.log("number of suggested options:", allTexts.length);

    if (allTexts.length > 5) {
        console.log("5th option:", allTexts[5]);
    }

    console.log("printing all the auto suggestions...");
    for (const text of allTexts) {
        console.log(text.replace(/\s+/g, ' ').trim());
    }

    // Re-open suggestions if a popup closed them, then click the matching option
    const smartphoneOption = options.filter({ hasText: /smartphone/i }).first();
    if (!(await smartphoneOption.isVisible())) {
        await searchBox.click();
    }
    await smartphoneOption.click();
});