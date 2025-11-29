// This is Related to GL COode Tab Only //

import { Locator, Page, expect } from "@playwright/test";
import { Helper } from "../utils/helper";

export class GlCodeTab{
    readonly page:Page;
    readonly helper:Helper;
    readonly glCodeLabelSelector:Locator;

    readonly mblBankingRenewalSelector:Locator;
    readonly mblBankingPaymentSelector:Locator;
    readonly eBankingRenewalSelector:Locator;
    readonly eBankingPaymentSelector:Locator;
    readonly missedCallRenewalIncomeSelector:Locator;
    readonly missedCallPaymentSelector:Locator;

    readonly scheduleRenewalIncomeSelector:Locator;
    readonly schedulePaymentSelector:Locator;
    readonly smsRenewalIncomeSelector:Locator;
    readonly smsPaymentSelector:Locator;
    readonly serviceResetIncomeSelector:Locator;
    readonly onlineBillPaymentSelector:Locator;

    readonly billingSelector:Locator;
    readonly customerCommisssionPayableSelector:Locator;
    readonly institutionCommissionPayableSelector:Locator;
    readonly commissionReceivableSelector:Locator;
    readonly rechargeIBTSelector:Locator;
    readonly vendorCommissionSelector:Locator;

    readonly commissionTaxSelector:Locator;
    readonly agentCommissionExpenseSelector:Locator;
    readonly agentCommissionPayableSelector:Locator;
    readonly cashBackExpenseSelector:Locator;
    readonly cashlessIncomeSelector:Locator;
    readonly cashlessPayableSelector:Locator;

    readonly commissionIncomeSelector:Locator;
    readonly commissionExpenseSelector:Locator;
    readonly advanceTaxSelector:Locator;
    readonly expenseForAdvanceSelector:Locator;

    readonly ebPaymentGlButtonSearchSelector:Locator;
    readonly missedCallRenewalIncomeSearchSelector:Locator;
    readonly missedCallPaymentGlSearchSelector:Locator;
    readonly scheduleRenewalIncomeGlSearchSelector:Locator;
    readonly schedulePaymentGlSearchSelector:Locator;
    readonly smsRenewalIncomeGlSearchSelector:Locator;

    readonly serviceResetIncomeGlSearchSelector:Locator;
    readonly onlineBillPaymentGlSearchSelector:Locator;
    readonly onlinebillingGlSearchSelector:Locator;
    readonly customerCommissionPayableGlSearchSelector:Locator;
    readonly institutionCommissionPayableGlSearchSelector:Locator;
    readonly commissionReceivableGlSearchSelector:Locator;
    readonly rechargeIBTGlSearchSelector:Locator;
    readonly vendorCommissionGlSearchSelector:Locator;
    readonly commissionTaxButtonSearchGlSearchSelector:Locator;
    readonly agentCommissionExpenseGlSearchSelector:Locator;
    readonly agentCommissionPayableGlSearchSelector:Locator;

    readonly cashBackExpenseGlSearchSelector:Locator;
    readonly cashlessIncomeGlSearchSelector:Locator;
    readonly cashlessPayableGlSearchSelector:Locator;
    readonly commissionIncomeGlSearchSelector:Locator;
    readonly commissionExpenseGlSearchSelector:Locator;
    readonly advanceTaxGlSearchSelector:Locator;
    readonly expenseForAdvanceGlSearchSelector:Locator;

    
    // readonly ebPaymentGlCodeInputSelector:Locator;
    // readonly ebPaymentGlNameSelector:Locator;


    readonly inputGlCodeSearchSelector:Locator;

    constructor (page:Page){
        this.page = page;
        this.helper = new Helper(page);
        this.glCodeLabelSelector = page.locator("#gl-code");

        this.mblBankingRenewalSelector = page.locator("label[for='RenewalIncomeGl']");
        this.mblBankingPaymentSelector = page.locator("label[for='MobileBankingPaymentGL']");
        this.eBankingRenewalSelector = page.locator("label[for='EbankRenewalGl']");
        this.eBankingPaymentSelector = page.locator("label[for='EBankPaymentGl']");
        this.missedCallRenewalIncomeSelector = page.locator("label[for='MisscallRenewalIncomeGlCode']");
        this.missedCallPaymentSelector = page.locator("label[for='MisscallPaymentGL']");

        this.scheduleRenewalIncomeSelector = page.locator("label[for='ScheduleRenewalIncomeGlCode']");
        this.schedulePaymentSelector = page.locator("label[for='SchedulePaymentGL']");
        this.smsRenewalIncomeSelector = page.locator("label[for='SmsRenewalIncomeGL']");
        this.smsPaymentSelector = page.locator("label[for='SmsPaymentGL']");
        this.serviceResetIncomeSelector = page.locator("label[for='MobileResetGl']");
        this.onlineBillPaymentSelector = page.locator("label[for='OnlineBillPaymentGl']");

        this.billingSelector = page.locator("label[for='BillingGl']");
        this.customerCommisssionPayableSelector = page.locator("label[for='CustomerCommissionPayableGl']");
        this.institutionCommissionPayableSelector = page.locator("label[for='InstitutionCommissionIncomeGl']");
        this.commissionReceivableSelector = page.locator("label[for='CommissionReceivableGl']");
        this.rechargeIBTSelector = page.locator("label[for='RechargeIbtGl']");
        this.vendorCommissionSelector = page.locator("label[for='VendorCommissionGl']");

        this.commissionTaxSelector = page.locator("label[for='CommissionTaxGl']");
        this.agentCommissionExpenseSelector = page.locator("label[for='AgentCommissionExpenseGl']");
        this.agentCommissionPayableSelector = page.locator("label[for='AgentCommissionPayableGl']");
        this.cashBackExpenseSelector = page.locator("label[for='CashbackExpenseGl']");
        this.cashlessIncomeSelector = page.locator("label[for='CashlessIncomeGl']");
        this.cashlessPayableSelector = page.locator("label[for='CashlessPayableGl']");

        this.commissionIncomeSelector = page.locator("label[for='CommissionIncomeGl']");
        this.commissionExpenseSelector = page.locator("label[for='CommissionExpenseGl']");
        this.advanceTaxSelector = page.locator("label[for='AdvanceTaxGl']");
        this.expenseForAdvanceSelector = page.locator("label[for='ExpenseForAdvanceTaxGl']");
           
        this.missedCallRenewalIncomeSearchSelector = page.locator("#missedCallRenewalIncomeGlButton");
        this.ebPaymentGlButtonSearchSelector = page.locator("#ebPaymentGlButton");
        this.missedCallPaymentGlSearchSelector = page.locator("#missedCallPaymentGlButton");
        this.scheduleRenewalIncomeGlSearchSelector = page.locator("#scheduleRenewalIncomeGlButton");
        this.schedulePaymentGlSearchSelector = page.locator("#schedulePaymentGlButton");
        this.smsRenewalIncomeGlSearchSelector = page.locator("#smsRenewalIncomeGlButton");

        this.serviceResetIncomeGlSearchSelector = page.locator("#serviceResetIncomeGlButton");
        this.onlineBillPaymentGlSearchSelector = page.locator("#onlineBillPaymentGlButton");
        this.onlinebillingGlSearchSelector = page.locator("#billingGlButton");
        this.customerCommissionPayableGlSearchSelector = page.locator("#customerCommissionPayableGlButton");
        this.institutionCommissionPayableGlSearchSelector = page.locator("#institutionCommissionPayableGlButton")
        this.commissionReceivableGlSearchSelector = page.locator("#commissionReceivableGlButton");
        this.rechargeIBTGlSearchSelector =page.locator("#rechargeIbtGlButton");
        this.vendorCommissionGlSearchSelector = page.locator("#vendorCommissionGlButton");
        this.commissionTaxButtonSearchGlSearchSelector = page.locator("#commissionTaxGlButton");
        this.agentCommissionExpenseGlSearchSelector = page.locator("#agentCommissionExpenseGlButton");
        this.agentCommissionPayableGlSearchSelector = page.locator("#agentCommissionPayableGlButton");

        this.cashBackExpenseGlSearchSelector =  page.locator("#cashBackExpenseGlButton");
        this.cashlessIncomeGlSearchSelector = page.locator("#cashlessIncomeGlButton");
        this.cashlessPayableGlSearchSelector =page.locator("#cashlessPayableGlButton");
        this.commissionIncomeGlSearchSelector = page.locator("#commissionIncomeGlButton");
        this.commissionExpenseGlSearchSelector = page.locator("#commissionExpenseGlButton");
        this.advanceTaxGlSearchSelector = page.locator("#advanceTaxGlButton");
        this.expenseForAdvanceGlSearchSelector = page.locator("#expenseForAdvanceGlButton");

    
        this.inputGlCodeSearchSelector = page.locator("input[name='glCode']");




    }

    async clickGlCodeTab(){
        await this.glCodeLabelSelector.click();
    }

    async assertmblBankingRenewalLabel(expectedText:string){
        await this.helper.assertText(this.mblBankingRenewalSelector,expectedText);
    }

    async assertmblBankingPaymentLabel(expectedText:string){
        await this.helper.assertText(this.mblBankingPaymentSelector,expectedText);
    }

    async asserteBankingRenewalLabel(expectedText:string){
        await this.helper.assertText(this.eBankingRenewalSelector,expectedText);
    }

    async asserteBankingPaymentLabel(expectedText:string){
        await this.helper.assertText(this.eBankingPaymentSelector,expectedText);
    }

    async assertmissedCallRenewalIncomLabel(expectedText:string){
        await this.helper.assertText(this.missedCallRenewalIncomeSelector,expectedText);
    }

    async assertmissedCallPaymentLabel(expectedText:string){
        await this.helper.assertText(this.missedCallPaymentSelector,expectedText);
    }

    async assertscheduleRenewalIncomeLabel(expectedText:string){
        await this.helper.assertText(this.scheduleRenewalIncomeSelector,expectedText);
    }

    async assertschedulePaymentLabel(expectedText:string){
        await this.helper.assertText(this.schedulePaymentSelector,expectedText);
    }

    async assertsmsRenewalIncomeLabel(expectedText:string){
        await this.helper.assertText(this.smsRenewalIncomeSelector,expectedText);
    }

    async assertsmsPaymentLabel(expectedText:string){
        await this.helper.assertText(this.smsPaymentSelector,expectedText);
    }

    async assertserviceResetIncomeLabel(expectedText:string){
        await this.helper.assertText(this.serviceResetIncomeSelector,expectedText);
    }

    async assertonlineBillPaymentLabel(expectedText:string){
        await this.helper.assertText(this.onlineBillPaymentSelector,expectedText);
    }


    async assertbillingLabel(expectedText:string){
        await this.helper.assertText(this.billingSelector,expectedText);
    }

    async assertcustomerCommisssionPayableLabel(expectedText:string){
        await this.helper.assertText(this.customerCommisssionPayableSelector,expectedText);
    }

    async assertinstitutionCommissionPayableLabel(expectedText:string){
        await this.helper.assertText(this.institutionCommissionPayableSelector,expectedText);
    }

    async assertcommissionReceivableLabel(expectedText:string){
        await this.helper.assertText(this.commissionReceivableSelector,expectedText);
    }

    async assertrechargeIBTLabel(expectedText:string){
        await this.helper.assertText(this.rechargeIBTSelector,expectedText);
    }

    async assertvendorCommissionLabel(expectedText:string){
        await this.helper.assertText(this.vendorCommissionSelector,expectedText);
    }

    async assertcommissionTaxLabel(expectedText:string){
        await this.helper.assertText(this.commissionTaxSelector,expectedText);
    }

    async assertagentCommissionExpenseLabel(expectedText:string){
        await this.helper.assertText(this.agentCommissionExpenseSelector,expectedText);
    }

    async assertagentCommissionPayableLabel(expectedText:string){
        await this.helper.assertText(this.agentCommissionPayableSelector,expectedText);
    }

    async assertcashBackExpenseLabel(expectedText:string){
        await this.helper.assertText(this.cashBackExpenseSelector,expectedText);
    }

    async assertcashlessIncomeLabel(expectedText:string){
        await this.helper.assertText(this.cashlessIncomeSelector,expectedText);
    }

    async assertcashlessPayableLabel(expectedText:string){
        await this.helper.assertText(this.cashlessPayableSelector,expectedText);
    }


    async assertcommissionIncomeLabel(expectedText:string){
        await this.helper.assertText(this.commissionIncomeSelector,expectedText);
    }

    async assertcommissionExpenseLabel(expectedText:string){
        await this.helper.assertText(this.commissionExpenseSelector,expectedText);
    }

    async assertadvanceTaxLabel(expectedText:string){
        await this.helper.assertText(this.advanceTaxSelector,expectedText);
    }

    async assertexpenseForAdvanceLabel(expectedText:string){
        await this.helper.assertText(this.expenseForAdvanceSelector,expectedText);
    }

    
    async cntrlBackSpaceEnter(){
        // await this.inputGlCodeSearchSelector.press('Control+A'); 
        // await this.inputGlCodeSearchSelector.press('Backspace'); 

        await this.inputGlCodeSearchSelector.click();
        // await this.inputGlCodeSearchSelector.fill('');
        await this.inputGlCodeSearchSelector.press('Control+A'); 
        await this.inputGlCodeSearchSelector.press('Backspace'); 
        await this.inputGlCodeSearchSelector.press('Enter');
        await this.page.waitForTimeout(1500);
    }

    async clickeBankingPaymentGlButtonSearch(){
        await this.ebPaymentGlButtonSearchSelector.click();
        await this.cntrlBackSpaceEnter();
    }

    async clickMissedCallRenewalIncomeButtonSearch(){
        await this.missedCallRenewalIncomeSearchSelector.click();
        await this.cntrlBackSpaceEnter();
    }


    async clickmissedCallPaymentGlButtonSearch(){
        await this.missedCallPaymentGlSearchSelector.click();
        await this.cntrlBackSpaceEnter();
    }

    async clickScheduleRenewalIncomeGlButtonSearch(){
        await this.scheduleRenewalIncomeGlSearchSelector.click();
        await this.cntrlBackSpaceEnter();
    }

    
    async clickSchedulePaymentGlButtonSearch(){
        await this.schedulePaymentGlSearchSelector.click();
        await this.cntrlBackSpaceEnter();
    }

    // async clicksmsRenewalIncomeGlButtonSearch(){
    //     await this.smsRenewalIncomeGlSearchSelector.click();
    //     await this.cntrlBackSpaceEnter();
    // }

    
    async clickserviceResetIncomeGlButtonSearch(){
        await this.serviceResetIncomeGlSearchSelector.click();
        await this.cntrlBackSpaceEnter();
    }
    

    
    async clickonlineBillPaymentGlButtonSearch(){
        await this.onlineBillPaymentGlSearchSelector.click();
        await this.cntrlBackSpaceEnter();
    }
    
    async clickbillingGlButtonSearch(){
        await this.onlinebillingGlSearchSelector.click();
        await this.cntrlBackSpaceEnter();
    }

    
    async clickcustomerCommissionPayableButtonSearch(){
        await this.customerCommissionPayableGlSearchSelector.click();
        await this.cntrlBackSpaceEnter();
    }

    
    async clickinstitutionCommissionPayableButtonSearch(){
        await this.institutionCommissionPayableGlSearchSelector.click();
        await this.cntrlBackSpaceEnter();
    }

    async clickcommissionReceivableButtonSearch(){
        await this.commissionReceivableGlSearchSelector.click();
        await this.cntrlBackSpaceEnter();
    }

    async clickrechargeIBTButtonSearch(){
        await this.rechargeIBTGlSearchSelector.click();
        await this.cntrlBackSpaceEnter();
    }

    async clickvendorCommissionButtonSearch(){
        await this.vendorCommissionGlSearchSelector.click();
        await this.cntrlBackSpaceEnter();
    }

    async clickcommissionTaxButtonSearch(){
        await this.commissionTaxButtonSearchGlSearchSelector.click();
        await this.cntrlBackSpaceEnter();
    }

    async clickagentCommissionExpenseButtonSearch(){
        await this.agentCommissionExpenseGlSearchSelector.click();
        await this.cntrlBackSpaceEnter();
    }

    async clickagentCommissionPayableButtonSearch(){
        await this.agentCommissionPayableGlSearchSelector.click();
        await this.cntrlBackSpaceEnter();
    }
    
    // ***************------------------*************************

    async clickcashBackExpenseButtonSearch(){
        await this.cashBackExpenseGlSearchSelector.click();
        await this.cntrlBackSpaceEnter();
    }

    async clickcashlessIncomeButtonSearch(){
        await this.cashlessIncomeGlSearchSelector.click();
        await this.cntrlBackSpaceEnter();
    }

    async clickcashlessPayableButtonSearch(){
        await this.cashlessPayableGlSearchSelector.click();
        await this.cntrlBackSpaceEnter();
    }


    async clickcommissionIncomeButtonSearch(){
        await this.commissionIncomeGlSearchSelector.click();
        await this.cntrlBackSpaceEnter();
    }

    async clickcommissionExpenseButtonSearch(){
        await this.commissionExpenseGlSearchSelector.click();
        await this.cntrlBackSpaceEnter();
    }

    async clickadvanceTaxButtonSearch(){
        await this.advanceTaxGlSearchSelector.click();
        await this.cntrlBackSpaceEnter();
    }
    
    
    async clickexpenseForAdvanceButtonSearch(){
        await this.expenseForAdvanceGlSearchSelector.click();
        await this.cntrlBackSpaceEnter();
    }
    
    

}