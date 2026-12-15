import {test, Locator, expect} from '@playwright/test';

test("verify dropdown contains duplicates", async ({page})=> {
    await page.goto('https://testautomationpractice.blogspot.com/');

    const dropDownOptions:Locator = page.locator('#colors>option'); //having duplicates
    //const dropdownOptions:Locator=page.locator('#animal>option'); //not having duplicates
    
    const optionsText:string[]=(await dropDownOptions.allTextContents()).map(text=>text.trim());

    const myset = new Set<string>(); //set - duplicates not allowed
    const duplicates:string[]=[]; //array - duplicates allowed

    for(const text of optionsText)
    {
        if(myset.has(text))
        {
            duplicates.push(text);
        }
        else{
            myset.add(text);
        }
    }

    console.log("duplicate options are:==>", duplicates);



    await page.waitForTimeout(5000);
})