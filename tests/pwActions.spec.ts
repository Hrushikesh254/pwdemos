import { test, expect, Locator } from '@playwright/test';

test('Text input Actions', async ({ page }) => {
    test.setTimeout(60000);
    await page.goto("https://testautomationpractice.blogspot.com/", { waitUntil: 'commit' });

    const textBox: Locator = page.locator("#name");

    await expect(textBox).toBeVisible({ timeout: 15000 });
    await expect(textBox).toBeEnabled();

    const maxLength: string | null = await textBox.getAttribute("maxlength"); //returns value of maxlength attribute of the element
    expect(maxLength).toBe("15");

    await textBox.fill("John Reddy");

    // console.log("text content of FirstName:", await textBox.textContent()); //return empty

    const enteredValue: string = await textBox.inputValue();
    console.log("Input value of the firstname :", enteredValue); //returns the input value of text box
    expect(enteredValue).toBe("John Reddy");

    await page.waitForTimeout(1000);
});

// radio buttons
test('Radio button Actions', async ({ page }) => {
    test.setTimeout(60000);
    await page.goto('https://testautomationpractice.blogspot.com/', { waitUntil: 'commit' });

    const maleRadio = page.getByRole('radio', { name: 'Male', exact: true });

    await expect(maleRadio).toBeVisible({ timeout: 15000 });
    await expect(maleRadio).toBeEnabled();
    await expect(maleRadio).not.toBeChecked();

    await maleRadio.check();
    await expect(maleRadio).toBeChecked();
    await page.waitForTimeout(1000);
});

test('checkbox Actions', async ({ page }) => {
    test.setTimeout(60000);
    await page.goto('https://testautomationpractice.blogspot.com/', { waitUntil: 'commit' });

    // 1. select specific checkbox (sunday) using getByLabel and assert
    const sundayCheckbox: Locator = page.getByLabel('Sunday');
    await expect(sundayCheckbox).toBeVisible({ timeout: 15000 });
    await sundayCheckbox.check();
    await expect(sundayCheckbox).toBeChecked();

    // // 2. select all checkboxes and assert each is checked
    // const days: string[] = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    // const checkboxes: Locator[] = days.map(index => page.getByLabel(index));
    // expect(checkboxes.length).toBe(7);

    // // 3. select all checkboxes and assert each is checked
    // for (const checkbox of checkboxes) {
    //     await checkbox.check();
    //     await expect(checkbox).toBeChecked();
    // }

    // // 4. Uncheck last 3 checkboxes and assert
    // for (const checkbox of checkboxes.slice(-3)) {
    //     await checkbox.uncheck();
    //     await expect(checkbox).not.toBeChecked();
    // }

    // await page.waitForTimeout(3000);

    // // 5. toggle checkboxes: if checked, unchecked; if unchecked, check. Assert state flipped 
    // for(const checkbox of checkboxes)
    // {
    //   if(await checkbox.isChecked()) //true
    //   {
    //     //only if checked 
    //     await checkbox.uncheck();
    //     await expect(checkbox).not.toBeChecked();
    //   }
    //   else
    //   {
    //     //only if not checked
    //     await checkbox.check();
    //     await expect(checkbox).toBeChecked(); 
    //   }
    // }
    // await page.waitForTimeout(3000);

// 6. randomly select check boxes - select checkboxes by index (1, 3, 6) and assert 
const days: string[] = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const checkboxes: Locator[] = days.map(day => page.getByLabel(day));
const indexes:number[]=[1,3,6];

for(const i of indexes)
{
  await checkboxes[i].check();
  await expect(checkboxes[i]).toBeChecked();  
}
});

// 7. select the checkbox based on the label 