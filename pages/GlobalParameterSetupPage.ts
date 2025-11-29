// This is Related to Basic Information Tab Only //

import { Locator, Page,expect } from "@playwright/test";
import { Helper } from "../utils/helper";
import { RandomNumberGenerator } from "../utils/randomNumberGenerator";

export class GlobalParameterSetupPage{
    readonly page:Page;
    readonly helper:Helper;
    readonly randomNumberGenerator:RandomNumberGenerator;

    readonly searchMenuSelector:Locator;
    readonly setupMenuSelector:Locator;
    readonly globalParameterMenuSelector:Locator;
    readonly globalparameterSetupTitleLabelSelector: Locator;
    readonly basicInformationLabelSelector:Locator;
    readonly glCodeLabelSelector:Locator;
    readonly notificationOtherConfigLabelSelector:Locator;
    readonly subscriptionConfigLabelSelector:Locator;

    readonly maxFailedLoginAttemptSelector:Locator;
    readonly credentialHistoryCountSelector:Locator;
    readonly companyAliasSelector:Locator;

    readonly commissionTaxRateSelector:Locator;
    readonly depositAlertLimitAmountSelector:Locator;
    readonly withdrawalAlertLimitAmount:Locator;

    readonly minimumInternalFundSelector:Locator;
    readonly maximumInternalFundSelector:Locator;
    readonly currencySymbolSelector:Locator;

    readonly currencySymbolNepaliSelector:Locator;
    readonly androidAppUrlSelector:Locator;
    readonly IOSAppUrlSelector:Locator;

    readonly OTPExpirationSelector:Locator;
    readonly localizationSelector:Locator;
    readonly centerMeetingNoticeDaysSelector:Locator;

    readonly spotQRExpirationSelector:Locator;
    readonly maximumOTPSendSelector:Locator;
    readonly renewalDaysExpireSelector:Locator;

    readonly serviceResetChargeSelector:Locator;
    readonly mobileUserPinSelector:Locator;
    readonly clientUserPasswordExpireSelector:Locator;

    readonly saveAndNextSelector:Locator;


    readonly maxFailedLoginAttemptInputSelector:Locator;
    readonly credentialHistoryCountInputSelector:Locator;
    readonly companyAliasInputSelector:Locator;

    readonly commissionTaxRateINputSelector:Locator;
    readonly depositAlertLimitAmountInputSelector:Locator;
    readonly withdrawalAlertLimitAmountInputSelector:Locator;

    readonly minimumInternalFundInputSelector:Locator;
    readonly maximumInternalFundInputSelector:Locator;
    readonly currencySymbolInputSelector:Locator;

    readonly currencySymbolNepaliInputSelector:Locator;
    readonly androidAppUrlInputSelector:Locator;
    readonly IOSAppUrlInputSelector:Locator;

    readonly OTPExpirationInputSelector:Locator;
    readonly localizationInputSelector:Locator;
    readonly centerMeetingNoticeDaysInputSelector:Locator;

    readonly spotQRExpirationInputSelector:Locator;
    readonly maximumOTPSendInputSelector:Locator;
    readonly renewalDaysExpireInputSelector:Locator;

    readonly serviceResetChargeInputSelector:Locator;
    readonly mobileUserPinInputSelector:Locator;
    readonly clientUserPasswordExpireInputSelector:Locator;




    constructor (page:Page){
        this.page = page;
        this.helper = new Helper(page);
        this.randomNumberGenerator = new RandomNumberGenerator();

        this.searchMenuSelector = page.locator("#searchMenuByCode");
        this.setupMenuSelector = page.getByRole("button", { name: "Setup" });
        this.globalParameterMenuSelector = page.getByRole("link", { name: "Global Parameter Setup", exact: true });
        this.globalparameterSetupTitleLabelSelector =page.locator("h6.text-black.font-bold.mb-xl-0.mb-2");
        this.basicInformationLabelSelector = page.locator("#basic-information");
        this.glCodeLabelSelector = page.locator("#gl-code");
        this.notificationOtherConfigLabelSelector = page.locator("#notification");
        this.subscriptionConfigLabelSelector = page.locator("#subscription");

        this.maxFailedLoginAttemptSelector = page.locator("label[for='maxFailedLoginAttempts']");
        this.credentialHistoryCountSelector = page.locator("label[for='credentialHistoryCount']");
        this.companyAliasSelector = page.locator("label[for='companyAlias']");

        this.commissionTaxRateSelector = page.locator("label[for='commissionTaxRate']");
        this.depositAlertLimitAmountSelector = page.locator("label[for='depositAlertLimitAmount']");
        this.withdrawalAlertLimitAmount = page.locator("label[for='withdrawalAlertLimitAmount']");

        this.minimumInternalFundSelector = page.locator("label[for='internalFundTransferLimitMin']");
        this.maximumInternalFundSelector = page.locator("label[for='internalFundTransferLimitMax']");
        this.currencySymbolSelector = page.locator("label[for='currencySymbol']");

        this.currencySymbolNepaliSelector = page.locator("label[for='currencySymbolLocal']");
        this.androidAppUrlSelector = page.locator("label[for='androidAppUrl']");
        this.IOSAppUrlSelector = page.locator("label[for='iosAppUrl']");

        this.OTPExpirationSelector = page.locator("label[for='otpExpiry']");
        this.localizationSelector = page.locator("label[for='localization']");
        this.centerMeetingNoticeDaysSelector = page.locator("label[for='centerMeetingNoticeDays']");
        
        this.spotQRExpirationSelector = page.locator("label[for='spotQrExpirationTime']");
        this.maximumOTPSendSelector = page.locator("label[for='otpSendCountMax']");
        this.renewalDaysExpireSelector = page.locator("label[for='renewalDaysBeforeExpiry']");

        this.serviceResetChargeSelector = page.locator("label[for='serviceResetChargeAmount']");
        this.mobileUserPinSelector = page.locator("label[for='mobileUserPinExpiryDay']");
        this.clientUserPasswordExpireSelector = page.locator("label[for='clientUserPasswordExpiryDay']");
       
        this.saveAndNextSelector = page.locator(".btn.btn-primary");


        this.maxFailedLoginAttemptInputSelector = page.locator("#maxFailedLoginAttempts");
        this.credentialHistoryCountInputSelector = page.locator("#credentialHistoryCount");
        this.companyAliasInputSelector = page.locator("#companyAlias");
        this.commissionTaxRateINputSelector = page.locator("#commissionTaxRate");
        this.depositAlertLimitAmountInputSelector = page.locator("#depositAlertLimitAmount");
        this.withdrawalAlertLimitAmountInputSelector = page.locator("#withdrawalAlertLimitAmount");
 
        this.minimumInternalFundInputSelector = page.locator("#internalFundTransferLimitMin");
        this.maximumInternalFundInputSelector = page.locator("#internalFundTransferLimitMax");
        this.currencySymbolInputSelector = page.locator("#currencySymbol");
        this.currencySymbolNepaliInputSelector = page.locator("#currencySymbolLocal");
        this.androidAppUrlInputSelector = page.locator("#androidAppUrl");
        this.IOSAppUrlInputSelector = page.locator("#iosAppUrl");

        this.OTPExpirationInputSelector = page.locator("#otpExpiry");
        this.localizationInputSelector = page.locator("#localization");
        this.centerMeetingNoticeDaysInputSelector = page.locator("#centerMeetingNoticeDays");
        this.spotQRExpirationInputSelector = page.locator("#spotQrExpirationTime");
        this.maximumOTPSendInputSelector = page.locator("#otpSendCountMax");
        this.renewalDaysExpireInputSelector = page.locator("#renewalDaysBeforeExpiry");
        this.serviceResetChargeInputSelector = page.locator("#serviceResetChargeAmount");
        this.mobileUserPinInputSelector = page.locator("#mobileUserPinExpiryDay");
        this.clientUserPasswordExpireInputSelector = page.locator("#clientUserPasswordExpiryDay");



       

    }

    async SearchNClickMenu(expectedText:any){
        await this.helper.fillSearchParameterNClick(this.searchMenuSelector,expectedText)
    }

    async clickSetupMenu(){
        await this.setupMenuSelector.click();
    }

    async clickGlobalParameterSetupMenu() {
        await this.globalParameterMenuSelector.click();
    }

    async assertGlobalparameterSetupTitleLabel(expectedText:string){
        await this.helper.assertText(this.globalparameterSetupTitleLabelSelector,expectedText);
    }
    async assertBasicInformationLabel(expectedText:string){
        await this.helper.assertText(this.basicInformationLabelSelector,expectedText);
    }

    async assertGLCodeLabel(expectedText:string){
        await this.helper.assertText(this.glCodeLabelSelector,expectedText);
    }

    async assertNotificationLabel(expectedText:string){
        await this.helper.assertText(this.notificationOtherConfigLabelSelector,expectedText);
    }

    async assertSubscriptionLabel(expectedText:string){
        await this.helper.assertText(this.subscriptionConfigLabelSelector,expectedText);
    }

    async assertMaxFailedLoginLabel(expectedText:string){
        await this.helper.assertText(this.maxFailedLoginAttemptSelector,expectedText);
    }

    async assertCredentialHistoryCountLabel(expectedText:string){
        await this.helper.assertText(this.credentialHistoryCountSelector,expectedText);
    }

    async assertCompanyAliasLabel(expectedText:string){
        await this.helper.assertText(this.companyAliasSelector,expectedText);
    }

    async assertCommissionTaxRateLabel(expectedText:string){
        await this.helper.assertText(this.commissionTaxRateSelector,expectedText);
    }

    async assertDepositAlertLabel(expectedText:string){
        await this.helper.assertText(this.depositAlertLimitAmountSelector,expectedText);
    }

    async assertWithdrawalAlertLabel(expectedText:string){
        await this.helper.assertText(this.withdrawalAlertLimitAmount,expectedText);
    }

    async assertMinInternalFunLabel(expectedText:string){
        await this.helper.assertText(this.minimumInternalFundSelector,expectedText);
    }

    async assertMaxInternalFunLabel(expectedText:string){
        await this.helper.assertText(this.maximumInternalFundSelector,expectedText);
    }

    async assertCurrencySymbolLabel(expectedText:string){
        await this.helper.assertText(this.currencySymbolSelector,expectedText);
    }

    async assertCurrencySymbolLocalLabel(expectedText:string){
        await this.helper.assertText(this.currencySymbolNepaliSelector,expectedText);
    }

    async assertAndroidAppUrlLabel(expectedText:string){
        await this.helper.assertText(this.androidAppUrlSelector,expectedText);
    }

    async assertIosAppUrlLabel(expectedText:string){
        await this.helper.assertText(this.IOSAppUrlSelector,expectedText);
    }


    async assertOTPExpirationLabel(expectedText:string){
        await this.helper.assertText(this.OTPExpirationSelector,expectedText);
    }

    async assertLocalizationLabel(expectedText:string){
        await this.helper.assertText(this.localizationSelector,expectedText);
    }

    async assertCenterMeetingLabel(expectedText:string){
        await this.helper.assertText(this.centerMeetingNoticeDaysSelector,expectedText);
    }

    async assertSpotQRExpiryLabel(expectedText:string){
        await this.helper.assertText(this.spotQRExpirationSelector,expectedText);
    }

    async assertMaximumOTPSendLabel(expectedText:string){
        await this.helper.assertText(this.maximumOTPSendSelector,expectedText);
    }

    async assertRenewalDaysLabel(expectedText:string){
        await this.helper.assertText(this.renewalDaysExpireSelector,expectedText);
    }

    async assertServiceResetChargeLabel(expectedText:string){
        await this.helper.assertText(this.serviceResetChargeSelector,expectedText);
    }

    async assertMobileUserPinLabel(expectedText:string){
        await this.helper.assertText(this.mobileUserPinSelector,expectedText);
    }

    async assertClientUserPasswordLabel(expectedText:string){
        await this.helper.assertText(this.clientUserPasswordExpireSelector,expectedText);
    }

    async assertSaveAndNextLabel(expectedText:string){
        await this.helper.assertText(this.saveAndNextSelector,expectedText);
    }

    async fillMaxFailedLoginAttempt() {
        const randomValue = this.randomNumberGenerator.generateMax2NumberDigit();
        console.log("MaxFailedLoginAttempt :: ",randomValue);
        await this.maxFailedLoginAttemptInputSelector.fill(randomValue.toString());
    }

    async fillCredentialHistoryCount() {
        const randomValue = this.randomNumberGenerator.generateMax2NumberDigit();
        console.log("CredentialHistoryCount :: ",randomValue);
        await this.credentialHistoryCountInputSelector.fill(randomValue.toString());
    }

    async fillCompanyAlias() {
        await this.companyAliasInputSelector.fill("Test Company");
    }

    async fillCommissionTaxRate() {
        const randomValue = this.randomNumberGenerator.generateRandomDecimal();
        console.log("CommissionTaxRate :: ",randomValue);
        await this.commissionTaxRateINputSelector.fill(randomValue.toString());
    }

    async fillDepositAlertLimitAmount() {
        const randomValue = this.randomNumberGenerator.generateMax9NumberDigit();
        console.log("DepositAlertLimitAmount :: ",randomValue);
        await this.depositAlertLimitAmountInputSelector.fill(randomValue.toString());
    }

    async fillWithdrawalAlertLimitAmount() {
        const randomValue = this.randomNumberGenerator.generateMax9NumberDigit();
        console.log("WithdrawalAlertLimitAmount :: ",randomValue);
        await this.withdrawalAlertLimitAmountInputSelector.fill(randomValue.toString());
    }
    
    // async fillMinInternalFundTransferLimit() {
    //     const randomValue = this.randomNumberGenerator.generateMax9NumberDigit();
    //     console.log("MinInternalFundTransferLimit :: ",randomValue);
    //     await this.minimumInternalFundInputSelector.fill(randomValue.toString());
    // }

    // async fillMaxInternalFundTransferLimit() {
    //     const randomValue = this.randomNumberGenerator.generateMax9NumberDigit();
    //     console.log("MaxInternalFundTransferLimit :: ",randomValue);
    //     await this.maximumInternalFundInputSelector.fill(randomValue.toString());
    // }


    async fillInternalFundTransferLimits() {
        // Generate min first
        const minValue = this.randomNumberGenerator.generateMax9NumberDigit();

        // Generate max in range [minValue, 999999999]
        const maxValue = minValue + Math.floor(Math.random() * (1000000000 - minValue));

        console.log("MinInternalFundTransferLimit :: ", minValue);
        console.log("MaxInternalFundTransferLimit :: ", maxValue);

        await this.minimumInternalFundInputSelector.fill(minValue.toString());
        await this.maximumInternalFundInputSelector.fill(maxValue.toString());
    }


    async fillCurrencySymbol() {
        await this.currencySymbolInputSelector.fill("Rupees");
    }

    async fillCurrencySymbolLocal() {
        await this.currencySymbolNepaliInputSelector.fill("रुपैयाँ");
    }

    async fillAndroidAppUrl() {
        await this.androidAppUrlInputSelector.fill("https://www.abc.com");
    }

    async fillIOSAppUrl() {
        await this.IOSAppUrlInputSelector.fill("https://www.abc.com");
    }

    async fillOTPExpirationTime() {
        const randomValue = this.randomNumberGenerator.generateNumberBetween5And99();
        console.log("OTPExpirationTime :: ",randomValue);
        await this.OTPExpirationInputSelector.fill(randomValue.toString());
    }

    async fillCenterMeetingNoticeDays() {
        const randomValue = this.randomNumberGenerator.generateMax2NumberDigit();
        console.log("CenterMeetingNoticeDays :: ",randomValue);
        await this.centerMeetingNoticeDaysInputSelector.fill(randomValue.toString());
    }

    async fillSpotOTPExpirationTime() {
        const randomValue = this.randomNumberGenerator.generateNumberBetween5And99();
        console.log("SpotOTPExpirationTime :: ",randomValue);
        await this.spotQRExpirationInputSelector.fill(randomValue.toString());
    }

    async fillMaximumOTPSendCount() {
        const randomValue = this.randomNumberGenerator.generateMax2NumberDigit();
        console.log("MaximumOTPSendCount :: ",randomValue);
        await this.maximumOTPSendInputSelector.fill(randomValue.toString());
    }

    async fillRenewalDaysBeforeExpire() {
        const randomValue = this.randomNumberGenerator.generateMax2NumberDigit();
        console.log("RenewalDaysBeforeExpire :: ",randomValue);
        await this.renewalDaysExpireInputSelector.fill(randomValue.toString());
    }
    
    async fillServiceResetChargeAmount() {
        const randomValue = this.randomNumberGenerator.generateMax5NumberDigit();
        console.log("ServiceResetChargeAmount :: ",randomValue);
        await this.serviceResetChargeInputSelector.fill(randomValue.toString());
    }

    async fillMobileUserPINExpireDay() {
        const randomValue = this.randomNumberGenerator.generateMax2NumberDigit();
        console.log("MobileUserPINExpireDay :: ",randomValue);
        await this.mobileUserPinInputSelector.fill(randomValue.toString());
    }

    async fillClientUserPasswordExpiryDay() {
        const randomValue = this.randomNumberGenerator.generateMax2NumberDigit();
        console.log("ClientUserPasswordExpiryDay :: ",randomValue);
        await this.clientUserPasswordExpireInputSelector.fill(randomValue.toString());
    }
    
    async ClickSaveAndNextButton(){
        await this.saveAndNextSelector.click();
    }


    


}