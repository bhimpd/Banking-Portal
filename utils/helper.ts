import { Page, Locator, expect } from "@playwright/test";

export class Helper{
    readonly page:Page;
    readonly columnHeaderSelector:Locator;
    readonly confirmModalMessageSelector:Locator;
    readonly modalCancelLabelSelector:Locator;
    readonly modalConfirmLabelSelector:Locator;

    readonly pageSizeDropDownSelector:Locator;

    readonly inputGlCodeSearchSelector:Locator;
    readonly singleLastRowSelector:Locator;
    readonly saveAndNextButtonSelector:Locator;
    readonly globalParameterSaveMessageSelector:Locator;




    constructor(page:Page){
        this.page=page;
        this.columnHeaderSelector = page.locator("span.pq-title-span");
        this.confirmModalMessageSelector = page.locator("p.alert-desc").nth(0);
        this.modalCancelLabelSelector = page.locator("#cancelBtn");
        this.modalConfirmLabelSelector = page.locator("#confirmBtn");

        this.pageSizeDropDownSelector = page.locator("select.pq-page-select");
        
        this.inputGlCodeSearchSelector = page.locator("input[name='glCode']");
        this.singleLastRowSelector = page.locator(".pq-grid-row");
        this.saveAndNextButtonSelector = page.getByRole('button', { name: 'Save & Next' });
        this.globalParameterSaveMessageSelector = page.getByRole("alertdialog", { name: "Global Parameter Setup has been saved successfully" });




    }

    async visitPage(expectedUrl:string){
        await this.page.goto(expectedUrl);
    }

    async assertURL(expectedUrl:string){
        await expect(this.page).toHaveURL(expectedUrl);
    }

    async assertText(expectedSelector:Locator, expectedText:string)
    {
        const actualText = await expectedSelector.textContent();
        expect(actualText?.trim()).toBe(expectedText.trim());
    }

    async fillSearchParameterNClick(expectedSelector:Locator, expectedText:any)
    {
        await expectedSelector.fill(expectedText);
        await this.page.waitForTimeout(1000);
        await expectedSelector.press("Enter");
        await this.page.waitForTimeout(1000);
    }


    async assertTextOnInputValue(expectedSelector:Locator, expectedText:string)
    {
        const actualText = await expectedSelector.inputValue();
        expect(actualText?.trim()).toBe(expectedText.trim());
    }


    async assertTextOnPlaceholder(expectedSelector:Locator, expectedText:string)
    {
        const placeholder = await expectedSelector.getAttribute('placeholder');
        expect(placeholder).toBe(expectedText);
    }

    async assertUrl(expectedSelector:Locator, expectedUrl:string)
    {
        const placeholder = await expectedSelector.getAttribute('href');
        expect(placeholder).toBe(expectedUrl);
    }

    async assertTableCoulmnHeaders(...expectedTexts: string[]) {
        const header = this.columnHeaderSelector;
        const length = await header.count();
        console.log("Lenght of the Columns Headers.....", length);

         if (length !== expectedTexts.length) {
            throw new Error(`Header count mismatch: expected ${expectedTexts.length}, got ${length}`);
        }

        for (let i=0; i<=length-1; i++){
            const columnText = (await header.nth(i).innerText()).trim(); 
            console.log(`Header ${i}:`, columnText);

            await expect(header.nth(i)).toHaveText(expectedTexts[i]);
            
        }
    }

    async clickSaveAndNextButton(){
        await this.saveAndNextButtonSelector.click();
    }

    async AssertAndClickConfirmModal(){

        const confirmMessage = await this.confirmModalMessageSelector.textContent();
        expect(confirmMessage).toBe("Are you sure you want to save changes?");

        const cancelLabel = await this.modalCancelLabelSelector.textContent();
        expect(cancelLabel).toBe(" Cancel ");

        const confirmLabel = await this.modalConfirmLabelSelector.textContent();
        expect(confirmLabel).toBe(" Confirm ");

        await this.modalConfirmLabelSelector.click();
        await expect(this.globalParameterSaveMessageSelector).toBeVisible();

    }

    async selectDropDownValue(){
        await this.pageSizeDropDownSelector.selectOption({ value: "1000" });
    }


    async assertSearchGlCodeAndGlName(expectedGlCode:string,expectedGlName:string){

        // await this.inputGlCodeSearchSelector.click();
        // await this.inputGlCodeSearchSelector.press('Control+A'); 
        // await this.inputGlCodeSearchSelector.press('Backspace'); 
        // await this.inputGlCodeSearchSelector.press("Enter");

        await this.inputGlCodeSearchSelector.fill(expectedGlCode);
        await this.inputGlCodeSearchSelector.press("Enter");

        //Assert the single Rows
        const rowLocator = this.singleLastRowSelector.last();

        const codeCell = this.page.locator('.pq-grid-cell').nth(0);
        const nameCell =  this.page.locator('.pq-grid-cell').nth(1);


        // Assert GL Code cell value
        await expect(codeCell).toHaveText(expectedGlCode);

        // Assert GL Name cell value
        await expect(nameCell).toHaveText(expectedGlName);

        // click the row
        await rowLocator.click({force:true});

        console.log(` Verified row -> Code: ${expectedGlCode}, Name: ${expectedGlName}`);

        await this.page.waitForTimeout(2000);



    }



}