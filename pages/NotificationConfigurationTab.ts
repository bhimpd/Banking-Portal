// This is Related to GL COode Tab Only //

import { Locator, Page, expect } from "@playwright/test";
import { Helper } from "../utils/helper";

export class NotifcationConfigurationab{
    readonly page:Page;
    readonly helper:Helper;
    readonly notificationLabelSelector:Locator;

    readonly smsAlertLocalSelector:Locator;
    readonly smsAlertForCustomerRegistrationSelector:Locator;
    readonly smsAlertForOpeningAccountSelector:Locator;
    readonly smsAlertForLoanReceiptSelector:Locator;
    readonly smsAlertFoCollectionReceiptSelector:Locator;
    readonly smsAlertForLoanDisburseSelector:Locator;
    readonly smsAlertForLoanRepaymentSelector:Locator;

    readonly pinRequiredForDepositStatementSelector:Locator;
    readonly pinRequiredForLoanStatementSelector:Locator;

    readonly showDepositAccountSelector:Locator;
    readonly showLoanAccountSelector:Locator;
    readonly showShareAccountSelector:Locator;
    readonly showFixedDepositAccountSelector:Locator;
    readonly includeBalanceInAlertSelector:Locator;
    readonly showAllDepositInStatementSelector:Locator;

    readonly smsAlertLocalCheckBoxSelector:Locator;


    constructor (page:Page){
        this.page = page;
        this.helper = new Helper(page);
        this.notificationLabelSelector =  page.locator("#notification");
       
        this.smsAlertLocalSelector =  page.locator("label[for='smsAlertLocal']").last();
        this.smsAlertForCustomerRegistrationSelector = page.locator("label[for='smsAlertForCustomerRegistration']").last();
        this.smsAlertForOpeningAccountSelector = page.locator("label[for='smsAlertForAccountOpen']").last();
        this.smsAlertForLoanReceiptSelector = page.locator("label[for='smsAlertForLoanRepayment']").last();
        this.smsAlertFoCollectionReceiptSelector = page.locator("label[for='smsAlertForCollectionReceipt']").last();
        this.smsAlertForLoanDisburseSelector = page.locator("label[for='smsAlertForLoanDisburse']").last();
        this.smsAlertForLoanRepaymentSelector = page.locator("label[for='sendAlertForDayEndAutoLoanRepay']").last();


        this.pinRequiredForDepositStatementSelector = page.locator("label[for='pinRequiredForDepositStatement']").last();
        this.pinRequiredForLoanStatementSelector = page.locator("label[for='pinRequiredForLoanStatement']").last();


        this.showDepositAccountSelector = page.locator("label[for='depositAccountShow']").last();
        this.showLoanAccountSelector = page.locator("label[for='loanAccountShow']").last();
        this.showShareAccountSelector = page.locator("label[for='shareAccountShow']").last();
        this.showFixedDepositAccountSelector = page.locator("label[for='fixedDepositAccountShow']").last();
        this.includeBalanceInAlertSelector = page.locator("label[for='includeBalanceInAlert']").last();
        this.showAllDepositInStatementSelector = page.locator("label[for='showAllDepositInStatement']").last();



    this.smsAlertLocalCheckBoxSelector = page.locator('input#smsAlertLocal');

           
    }

    async clickNotificationAndConfigurationTab(){
        await this.notificationLabelSelector.click();
    }


    async assertHeadingLabels(){
        await expect(this.page.getByRole("heading", { name: "SMS Alert Configuration" })).toBeVisible();
        await expect(this.page.getByRole("heading", { name: "PIN Configuration" })).toBeVisible();
        await expect(this.page.getByRole("heading", { name: "Account" })).toBeVisible();
    }

    async assertsmsAlertLocalLabel(expectedText:string){
        await this.helper.assertText(this.smsAlertLocalSelector,expectedText);
    }

    async assertsmsAlertForCustomerRegistrationLabel(expectedText:string){
        await this.helper.assertText(this.smsAlertForCustomerRegistrationSelector,expectedText);
    }

    async assertsmsAlertForOpeningAccountLabel(expectedText:string){
        await this.helper.assertText(this.smsAlertForOpeningAccountSelector,expectedText);
    }

    async assertsmsAlertForLoanReceiptLabel(expectedText:string){
        await this.helper.assertText(this.smsAlertForLoanReceiptSelector,expectedText);
    }

    async assertsmsAlertFoCollectionReceiptLabel(expectedText:string){
        await this.helper.assertText(this.smsAlertFoCollectionReceiptSelector,expectedText);
    }

    async assertsmsAlertForLoanDisburseLabel(expectedText:string){
        await this.helper.assertText(this.smsAlertForLoanDisburseSelector,expectedText);
    }

    async assertsmsAlertForLoanRepaymentLabel(expectedText:string){
        await this.helper.assertText(this.smsAlertForLoanRepaymentSelector,expectedText);
    }


     async assertpinRequiredForDepositStatementLabel(expectedText:string){
        await this.helper.assertText(this.pinRequiredForDepositStatementSelector,expectedText);
    }

    async assertpinRequiredForLoanStatementLabel(expectedText:string){
        await this.helper.assertText(this.pinRequiredForLoanStatementSelector,expectedText);
    }


    async assertshowDepositAccountLabel(expectedText:string){
        await this.helper.assertText(this.showDepositAccountSelector,expectedText);
    }

    async assertshowLoanAccountLabel(expectedText:string){
        await this.helper.assertText(this.showLoanAccountSelector,expectedText);
    }

    async assertshowShareAccountLabel(expectedText:string){
        await this.helper.assertText(this.showShareAccountSelector,expectedText);
    }

    async assertshowFixedDepositAccountLabel(expectedText:string){
        await this.helper.assertText(this.showFixedDepositAccountSelector,expectedText);
    }


     async assertincludeBalanceInAlertLabel(expectedText:string){
        await this.helper.assertText(this.includeBalanceInAlertSelector,expectedText);
    }

    async assertshowAllDepositInStatementLabel(expectedText:string){
        await this.helper.assertText(this.showAllDepositInStatementSelector,expectedText);
    }

    async randomizeCheckboxes() {
        const checkboxes = this.page.locator('input[type="checkbox"]');
        const count = await checkboxes.count();
        console.log("Total checkboxes found:", count);

        for (let i = 0; i < count; i++) {
            const checkbox = checkboxes.nth(i);
            const id = await checkbox.getAttribute('id');
            console.log("Checkbox ID:", id);

            // The clickable label associated with the checkbox
            const label = this.page.locator(`label[for='${id}']`).last();

            // Randomly decide checked or unchecked
            const randomChoice = Math.random() < 0.5;
            console.log("Random choice:", randomChoice);

            if (randomChoice) {
                // Ensure it is checked
                if (!(await checkbox.isChecked())) {
                    await label.click();
                }
                await expect(checkbox).toBeChecked();
                console.log(`✅ Checkbox ${id} set to CHECKED`);
            } else {
                // Ensure it is unchecked
                if (await checkbox.isChecked()) {
                    await label.click();
                }
                await expect(checkbox).not.toBeChecked();
                console.log(`✅ Checkbox ${id} set to UNCHECKED`);
            }
        }
    }

}