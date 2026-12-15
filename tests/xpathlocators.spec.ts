import { test, expect } from '@playwright/test';

test("XPath demo in playwright", async ({ page }) => {
  await page.goto("https://demowebshop.tricentis.com/");

  // 1. Recommended: User-facing locator instead of brittle XPath
  const logo = page.getByRole('img', { name: 'Tricentis Demo Web Shop' });
  await expect(logo).toBeVisible();

  // 2. If you specifically need an absolute XPath, prefix it with `xpath=`
  const absoluteLogo = page.locator("xpath=/html/body/div[4]/div[1]/div[1]/div[1]/a/img");
  await expect(absoluteLogo).toBeVisible();

  // 3. Relative XPath works natively because it starts with `//` (fixed case for 'computer')
  const products = page.locator("//h2/a[contains(@href,'computer')]");
  const productsCount = await products.count();
  console.log("No of computer related products:", productsCount);
  expect(productsCount).toBeGreaterThan(0);
});