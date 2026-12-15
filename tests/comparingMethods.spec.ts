import { test, Locator, expect } from '@playwright/test';

test("comparing methods", async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")

    const products:Locator = page.locator('.product-title');

    // // // 1) innerText() vs textContent()
    // // console.log(await products.nth(1).innerText()); //14.1-inch Laptop
    // // console.log(await products.nth(1).textContent()); 

    // const count = await products.count();

    // for(let i=0; i<count; i++)
    // {
    //     // const productName :string = await products.nth(i).innerText(); //extract plain text. eleminates whitespace and line break
    //     // console.log(productName);

    //     // const productName: string | null = await products.nth(i).textContent(); //extract text including hidden elements. includes extra whitespace, line breaks etc...
    //     // console.log(productName);

    //     const productName: string | null = await products.nth(i).textContent();
    //     console.log(productName?.trim());
    // }

    // // 2) allInnerText() vs allTextContent()
    // console.log("*******comparing allInnerText() vs allTextContent()*******")

    // const productNames: string[] = await products.allInnerTexts();
    // console.log("products nme captured by allInnerText(): ", productNames);

    // const productNamesTrimmed:string[]=productNames.map(text=>text.trim());
    // console.log("product name after trimmed", productNamesTrimmed)

    //3) all - converts Locator ---> Locator[]
    //Returns array of Locators (stores locators of products)/converts locator to array of locators (for iteration)

    const productsLocator:Locator[]=await products.all();
    console.log(productsLocator);

    // console.log(await productsLocator[1].innerText);

    // // for of loop
    // for(let productloc of productsLocator)
    // {
    //     console.log(await productloc.innerText());
    // }

    // for in loop
    for(let i in productsLocator)
    {
        console.log(await productsLocator[i].innerText());
    }
})