/*
    Locator - identifies the element on the page.
    DOM - Document object model
    DOM is an api interface provided by browser 

    1) page.getByAltText() to locate an element, usually image, by its text alternative.
    2) page.getByText() to locate by text content.
    3) page.getByRole() to locate by explicit and implicit accessibility attributes.
    4) page.getByLabel() to locate a form control by associated label's text.
    5) page.getByPlaceholder() to locate an input by placeholder. 

    6) page.getByTitle() to locate an element by its title attribute.
    7) page.getByTestId() to locate an element based on its data-testid attribute
 */

import {test, expect, Locator} from '@playwright/test';

test("verify playwright locators", async ({page}) => {
    await page.setContent(`
        <a href="#home"><img alt="nopCommerce demo store"></a>
        <h1>Welcome to our store</h1>
        <a href="#register">Register</a>
        <style>#register { display: none; } #register:target { display: block; }</style>
        <h2 id="register">Register</h2>
        <form>
            <label for="first-name">First name:</label>
            <input id="first-name">
            <label for="last-name">Last name:</label>
            <input id="last-name">
            <label for="email">Email:</label>
            <input id="email" type="email">
        </form>
    `);
    // 1. page.getByAltText() - identifies images (and similar elements) based on the alt attribute.
    // Use this locator when your element supports alt text such as img and area elements.

    const logo:Locator = page.getByAltText("nopCommerce demo store")
    await logo.click();
    await expect(logo).toBeVisible();

    //2. page.getByText() - find an element by the text it contains. you can match by substring, exact string, or regular expression. This locator is useful for finding elements that contain specific text content, such as buttons, links, or headings. 
    // locate by visible text 
    // use this locator to find non interactive elements like div, span, p etc 
    //for interactive elements like button, a, input, etc use role locator.

    /*
    <p>welcome</p>
    <div>hello</div> 
     */

    //const text:Locator = page.getByText("Welcome to our store")
    //await expect(text).toBeVisible();

    // await expect(page.getByText("Welcome to")).toBeVisible();
    await expect(page.getByText(/Welcome\s+To\s+Our\s+Store/i)).toBeVisible();

    // 3) page.getByRole() to locate by explicit and implicit accessibility attributes.
    /* 
    role locators includes buttons, checkboxes, links, lists, headings, tables, and many more and follow W3C specifications for ARIA role.
    prefer for interactive elements like button, checkbox, link, list, heading, table etc.
    */

    await page.getByRole("link", { name: "Register" }).click();
    await expect(page.getByRole("heading", { name: "Register" })).toBeVisible();

    // 4) page.getByLabel() to locate a form control by associated label's text.
    await page.getByLabel('First name:').fill('John');
    await page.getByLabel('Last name:').fill('Doe');
    await page.getByLabel('Email:').fill('abc@gmail.com');

    // 5) page.getByPlaceholder() to locate an input by placeholder. 
    await page.getByPlaceholder("Search store").fill('Apple MacBook Pro');

    // 6) page.getByTitle() to locate an element by its title attribute.
    // when to use: when your element has a meaningful title attribute 
    await expect(page.getByTitle("Show products in category Digital downloads").first()).toHaveText("Digital downloads");  
    
}) 