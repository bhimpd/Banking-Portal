import { test, expect } from '@playwright/test';
import { Helper } from '../utils/helper';
import { LoginPage } from '../pages/LoginPage';
import { GlobalParameterSetupPage } from '../pages/GlobalParameterSetupPage';
import { GlCodeTab } from '../pages/GlCodeTab';
import { NotifcationConfigurationab } from '../pages/NotificationConfigurationTab';
import { ApiValidator } from '../utils/apiValidator';

import dotenv from 'dotenv';

dotenv.config();

test.describe.serial("Global Parameter Setup Module:", () => {

    
    test.beforeEach(async ({ page }) => {
        const helper = new Helper(page);
        const login = new LoginPage(page);

        const bankBaseUrl = process.env.BANK_BASEURL;
        const loginUrl = `${bankBaseUrl}#/auth/login`;

        const bankUsername = process.env.BANK_USERNAME;
        const bankPassword = process.env.BANK_PASSWORD;

        if (!bankBaseUrl || !bankUsername || !bankPassword) {
            throw new Error('Environment variables BANK_BASEURL, BANK_USERNAME, or BANK_PASSWORD are not defined!');
        }

        const context = page.context();
        await context.clearCookies();

        await helper.visitPage(loginUrl);

        await login.loginCredentials(bankUsername,bankPassword);
        await page.waitForTimeout(2000);
        // await page.reload({ waitUntil: 'networkidle' });

        const dashboardUrl = `${bankBaseUrl}/#/mDabali/dashboard`;
        await helper.assertURL(dashboardUrl);
        await login.assertUsername(bankUsername);
        await page.waitForTimeout(2000);
    });

    test("TC_01: Positive:(Basic Information Tab) Should assert all visible texts in Basic Information Ta", async ({ page }) => {
        const global = new GlobalParameterSetupPage(page);
        const helper = new Helper(page);
        const bankBaseUrl = process.env.BANK_BASEURL;


        await global.SearchNClickMenu("Global Parameter Setup");
        await global.clickSetupMenu();
        await global.clickGlobalParameterSetupMenu();
        const globalParameterDashboardUrl = `${bankBaseUrl}/#/mDabali/mobile-banking-management/setup/global-parameter-setup/basic-information`;
        await helper.assertURL(globalParameterDashboardUrl);
        await expect(page).toHaveTitle("Banking Portal");

        await global.assertGlobalparameterSetupTitleLabel("Global Parameter Setup");
        await global.assertBasicInformationLabel("Basic Information");
        await global.assertGLCodeLabel("GL Code");
        await global.assertNotificationLabel("Notification & Other Configuration");
        await global.assertSubscriptionLabel("Subscription Configuration");


        await global.assertMaxFailedLoginLabel("Max Failed Login Attempts *");
        await global.assertCredentialHistoryCountLabel("Credential History Count *");
        await global.assertCompanyAliasLabel("Company Alias *");
        await global.assertCommissionTaxRateLabel("Commission Tax Rate *");
        await global.assertDepositAlertLabel("Deposit Alert Limit Amount *");
        await global.assertWithdrawalAlertLabel("Withdrawal Alert Limit Amount *");
        
        await global.assertMinInternalFunLabel("Minimum Internal Fund Transfer Limit *");
        await global.assertMaxInternalFunLabel("Maximum Internal Fund Transfer Limit *");
        await global.assertCurrencySymbolLabel("Currency Symbol *");
        await global.assertCurrencySymbolLocalLabel("Currency Symbol Nepali *");
        await global.assertAndroidAppUrlLabel("Android App Url *");
        await global.assertIosAppUrlLabel("IOS App Url *");

        await global.assertOTPExpirationLabel("OTP Expiration Time (In Minutes) *");
        await global.assertLocalizationLabel("Localization *");
        await global.assertCenterMeetingLabel("Center Meeting Notice Days *");

        await global.assertSpotQRExpiryLabel("Spot QR Expiration Time (In Minutes) *");
        await global.assertMaximumOTPSendLabel("Maximum OTP Send Count *");
        await global.assertRenewalDaysLabel("Renewal Days Before Expiry *");
        await global.assertServiceResetChargeLabel("Service Reset Charge Amount *");
        await global.assertMobileUserPinLabel("Mobile User PIN Expiry Day *");
        await global.assertClientUserPasswordLabel("Client User Password Expiry Day *");
        await global.assertSaveAndNextLabel("Save & Next");

        await page.waitForTimeout(2000);
    });

    test("TC_02: Positive: (Basic Information Tab) Fill and Verify all the Inputs Fields ", async ({page}) => {
            const global = new GlobalParameterSetupPage(page);
            const helper = new Helper(page);
            const bankBaseUrl = process.env.BANK_BASEURL;


            await global.SearchNClickMenu("Global Parameter Setup");
            await global.clickSetupMenu();
            await global.clickGlobalParameterSetupMenu();
            const globalParameterDashboardUrl = `${bankBaseUrl}/#/mDabali/mobile-banking-management/setup/global-parameter-setup/basic-information`;
            await helper.assertURL(globalParameterDashboardUrl);
            await expect(page).toHaveTitle("Banking Portal");

            await global.fillMaxFailedLoginAttempt();
            await global.fillCredentialHistoryCount();
            await global.fillCompanyAlias();
            await global.fillCommissionTaxRate();
            await global.fillDepositAlertLimitAmount();
            await global.fillWithdrawalAlertLimitAmount();

            // await global.fillMinInternalFundTransferLimit();
            // await global.fillMaxInternalFundTransferLimit();

            await global.fillInternalFundTransferLimits();

            await global.fillCurrencySymbol();
            await global.fillCurrencySymbolLocal();
            await global.fillAndroidAppUrl();
            await global.fillIOSAppUrl();


            await global.fillOTPExpirationTime();
            await global.fillCenterMeetingNoticeDays();
            await global.fillSpotOTPExpirationTime();
            await global.fillMaximumOTPSendCount();
            await global.fillRenewalDaysBeforeExpire();
            await global.fillServiceResetChargeAmount();
            await global.fillMobileUserPINExpireDay();
            await global.fillClientUserPasswordExpiryDay();

            await global.ClickSaveAndNextButton();
            await helper.AssertAndClickConfirmModal();

            await page.waitForTimeout(2000);


    });

    test("TC_03: Positive:(GL Code Tab) Should assert all visible texts in the GL Code Tab", async ({ page }) => {
        const global = new GlobalParameterSetupPage(page);
        const glcode = new GlCodeTab(page);
        const helper = new Helper(page);
        const bankBaseUrl = process.env.BANK_BASEURL;


        await global.SearchNClickMenu("Global Parameter Setup");
        await global.clickSetupMenu();
        await global.clickGlobalParameterSetupMenu();
        const globalParameterDashboardUrl = `${bankBaseUrl}/#/mDabali/mobile-banking-management/setup/global-parameter-setup/basic-information`;
        await helper.assertURL(globalParameterDashboardUrl);
        await expect(page).toHaveTitle("Banking Portal");

        
        await global.assertGlobalparameterSetupTitleLabel("Global Parameter Setup");
        await global.assertBasicInformationLabel("Basic Information");
        await global.assertGLCodeLabel("GL Code");
        await global.assertNotificationLabel("Notification & Other Configuration");
        await global.assertSubscriptionLabel("Subscription Configuration");

        await glcode.clickGlCodeTab();
        const glCodeTabUrl = `${bankBaseUrl}/#/mDabali/mobile-banking-management/setup/global-parameter-setup/gl-code`;
        await helper.assertURL(glCodeTabUrl);


        await glcode.assertmblBankingRenewalLabel("Mobile Banking Renewal GL");
        await glcode.assertmblBankingPaymentLabel("Mobile Banking Payment GL");
        await glcode.asserteBankingRenewalLabel("E-Banking Renewal GL");
        await glcode.asserteBankingPaymentLabel("E-Banking Payment GL");
        await glcode.assertmissedCallRenewalIncomLabel("Missed-call Renewal Income GL");
        await glcode.assertmissedCallPaymentLabel("Missed-call Payment GL");

        await glcode.assertscheduleRenewalIncomeLabel("Schedule Renewal Income GL");
        await glcode.assertschedulePaymentLabel("Schedule Payment GL");
        await glcode.assertsmsRenewalIncomeLabel("SMS Renewal Income GL");
        await glcode.assertsmsPaymentLabel("SMS Payment GL");
        await glcode.assertserviceResetIncomeLabel("Service Reset Income GL");
        await glcode.assertonlineBillPaymentLabel("Online Bill Payment GL");
      
        await glcode.assertbillingLabel("Billing GL");
        await glcode.assertcustomerCommisssionPayableLabel("Customer Commission Payable GL");
        await glcode.assertinstitutionCommissionPayableLabel("Institution Commission Payable GL");
        await glcode.assertcommissionReceivableLabel("Commission Receivable GL");
        await glcode.assertrechargeIBTLabel("Recharge IBT GL");
        await glcode.assertvendorCommissionLabel("Vendor Commission GL");
      

        await glcode.assertcommissionTaxLabel("Commission Tax GL");
        await glcode.assertagentCommissionExpenseLabel("Agent Commission Expense GL");
        await glcode.assertagentCommissionPayableLabel("Agent Commission Payable GL");
        await glcode.assertcashBackExpenseLabel("Cash Back Expense GL");
        await glcode.assertcashlessIncomeLabel("Cashless Income GL");
        await glcode.assertcashlessPayableLabel("Cashless Payable GL");

        await glcode.assertcommissionIncomeLabel("Commission Income GL");
        await glcode.assertcommissionExpenseLabel("Commission Expense GL");
        await glcode.assertadvanceTaxLabel("Advance Tax GL");
        await glcode.assertexpenseForAdvanceLabel("Expense For Advance GL");
      



        await page.waitForTimeout(2000);
    });


    test("TC_04: ************ Positive:(GL Code Tab) Fill and Verify all the Inputs Fields ************", async ({ page }) => {
        test.setTimeout(240000);    // 4 mins

        const global = new GlobalParameterSetupPage(page);
        const glcode = new GlCodeTab(page);
        const helper = new Helper(page);
        const apiValidator = new ApiValidator(page, helper);
        const bankBaseUrl = process.env.BANK_BASEURL;

        // navigate
        await global.SearchNClickMenu("Global Parameter Setup");
        await global.clickSetupMenu();
        await global.clickGlobalParameterSetupMenu();
        await helper.assertURL(`${bankBaseUrl}/#/mDabali/mobile-banking-management/setup/global-parameter-setup/basic-information`);
        await expect(page).toHaveTitle("Banking Portal");

        // page labels
        await global.assertGlobalparameterSetupTitleLabel("Global Parameter Setup");
        await global.assertBasicInformationLabel("Basic Information");
        await global.assertGLCodeLabel("GL Code");
        await global.assertNotificationLabel("Notification & Other Configuration");
        await global.assertSubscriptionLabel("Subscription Configuration");

        // go to GL Code tab
        await glcode.clickGlCodeTab();
        await helper.assertURL(`${bankBaseUrl}/#/mDabali/mobile-banking-management/setup/global-parameter-setup/gl-code`);
        await page.waitForTimeout(500);

        // ----------  API: EBankPaymentGl ----------
        await glcode.clickeBankingPaymentGlButtonSearch();
        await apiValidator.handleApiAndGrid( "/global/gl-list/EBankPaymentGl", page.locator("#EBankPaymentGl"), page.locator("input[formcontrolname='ebPaymentGlName']"),"E-Banking Payment Gl List");


        // ----------  API: MisscallRenewalIncomeGl ----------
        await glcode.clickMissedCallRenewalIncomeButtonSearch();
        await apiValidator.handleApiAndGrid("/global/gl-list/MisscallRenewalIncomeGlCode", page.locator("#MisscallRenewalIncomeGlCode"), page.locator("input[formcontrolname='missedCallRenewalIncomeGlName']"),"Missed-call Renewal Income GL List");
     

        // ----------  API: MisscallPaymentGL ----------
        await glcode.clickmissedCallPaymentGlButtonSearch();
        await apiValidator.handleApiAndGrid("/global/gl-list/MisscallPaymentGL", page.locator("#MisscallPaymentGL"), page.locator("input[formcontrolname='missedCallPaymentGlName']"),"Missed-call Payment GL List");


        // ----------  API: Schedule Renewal Income GL ----------
        await glcode.clickScheduleRenewalIncomeGlButtonSearch();
        await apiValidator.handleApiAndGrid("/global/gl-list/ScheduleRenewalIncomeGlCode", page.locator("#ScheduleRenewalIncomeGlCode"), page.locator("input[formcontrolname='scheduleRenewalIncomeGlName']"),"Schedule Renewal Income GL List");


         // ----------  API: Schedule Payment GL ----------
        await glcode.clickSchedulePaymentGlButtonSearch();
        await apiValidator.handleApiAndGrid("/global/gl-list/SchedulePaymentGL", page.locator("#SchedulePaymentGL"), page.locator("input[formcontrolname='schedulePaymentGlName']"),"Schedule Payment GL List");


        // ----------  API: SMS Renewal Income GL ---------- WORK IN PROGRESS.....
        // await glcode.clicksmsRenewalIncomeGlButtonSearch();
        // await apiValidator.handleApiAndGrid("/global/gl-list/SmsRenewalIncomeGL", page.locator("#SchedulePaymentGL"), page.locator("input[formcontrolname='schedulePaymentGlName']"),"Schedule Payment GL List");


        // ----------  API: Service Reset Income GL ----------
        await glcode.clickserviceResetIncomeGlButtonSearch();
        await apiValidator.handleApiAndGrid("/global/gl-list/MobileResetGl", page.locator("#MobileResetGl"), page.locator("input[formcontrolname='serviceResetIncomeGlName']"),"Service Reset Income GL List");

        // ----------- API: Online Bill Payment GL ------------
        await glcode.clickonlineBillPaymentGlButtonSearch();
        await apiValidator.handleApiAndGrid("/global/gl-list/OnlineBillPaymentGl", page.locator("#OnlineBillPaymentGl"), page.locator("input[formcontrolname='onlineBillPaymentGlName']"),"Online Bill Payment GL List");

        // ----------- API:  Bill  GL ------------
        await glcode.clickbillingGlButtonSearch();
        await apiValidator.handleApiAndGrid("/global/gl-list/BillingGl", page.locator("#BillingGl"), page.locator("input[formcontrolname='billingGlName']"),"Billing GL List");


         // ----------- API:  Customer Commission Payable GL ------------
        await glcode.clickcustomerCommissionPayableButtonSearch();
        await apiValidator.handleApiAndGrid("/global/gl-list/CustomerCommissionPayableGl", page.locator("#CustomerCommissionPayableGl"), page.locator("input[formcontrolname='customerCommissionPayableGlName']"),"Customer Commission Payable GL List");

        // ----------- API:  Institution Commission Payable GL ------------
        await glcode.clickinstitutionCommissionPayableButtonSearch();
        await apiValidator.handleApiAndGrid("/global/gl-list/InstitutionCommissionIncomeGl", page.locator("#InstitutionCommissionIncomeGl"), page.locator("input[formcontrolname='institutionCommissionPayableGlName']"),"Institution Commission Payable GL List");


        // ------------------API : Commission Receivable GL ----------------
        await glcode.clickcommissionReceivableButtonSearch();
        await apiValidator.handleApiAndGrid("/global/gl-list/CommissionReceivableGl", page.locator("#CommissionReceivableGl"), page.locator("input[formcontrolname='commissionReceivableGlName']"),"Commission Receivable GL List");


        // ------------------API : Recharge IBT GL ----------------
        await glcode.clickrechargeIBTButtonSearch();
        await apiValidator.handleApiAndGrid("/global/gl-list/RechargeIbtGl", page.locator("#RechargeIbtGl"), page.locator("input[formcontrolname='rechargeIbtGlName']"),"Recharge IBT GL List");


        // ------------------ API : Vendor Commission GL ----------------
        await glcode.clickvendorCommissionButtonSearch();
        await apiValidator.handleApiAndGrid("/global/gl-list/VendorCommissionGl", page.locator("#VendorCommissionGl"), page.locator("input[formcontrolname='vendorCommissionGlName']"),"Vendor Commission GL List");


        // ------------------ API :Commission Tax GL ----------------
        await glcode.clickcommissionTaxButtonSearch();
        await apiValidator.handleApiAndGrid("/global/gl-list/CommissionTaxGl", page.locator("#CommissionTaxGl"), page.locator("input[formcontrolname='commissionTaxGlName']"),"Commission Tax GL List");

        // ------------------ API :Agent Commission Expense GL ----------------
        await glcode.clickagentCommissionExpenseButtonSearch();
        await apiValidator.handleApiAndGrid("/global/gl-list/AgentCommissionExpenseGl", page.locator("#AgentCommissionExpenseGl"), page.locator("input[formcontrolname='agentCommissionExpenseGlName']"),"Agent Commission Expense GL List");

        // ------------------ API :Agent Commission Payable GL ----------------
        await glcode.clickagentCommissionPayableButtonSearch();
        await apiValidator.handleApiAndGrid("/global/gl-list/AgentCommissionPayableGl", page.locator("#AgentCommissionPayableGl"), page.locator("input[formcontrolname='agentCommissionPayableGlName']"),"Agent Commission Payable GL List");


        // ------------------ API :Cash Back Expense GL ----------------
        await glcode.clickcashBackExpenseButtonSearch();
        await apiValidator.handleApiAndGrid("/global/gl-list/CashbackExpenseGl", page.locator("#CashbackExpenseGl"), page.locator("input[formcontrolname='cashBackExpenseGlName']"),"Cash Back Expense GL List");

        // ------------------ API : Cashless Income GL ----------------
        await glcode.clickcashlessIncomeButtonSearch();
        await apiValidator.handleApiAndGrid("/global/gl-list/CashlessIncomeGl", page.locator("#CashlessIncomeGl"), page.locator("input[formcontrolname='cashlessIncomeGlName']"),"Cashless Income GL List");

        // ------------------ API : Cashless Payable GL ----------------
        await glcode.clickcashlessPayableButtonSearch();
        await apiValidator.handleApiAndGrid("/global/gl-list/CashlessPayableGl", page.locator("#CashlessPayableGl"), page.locator("input[formcontrolname='cashlessPayableGlName']"),"Cashless Payable GL List");


         // ------------------ API : Commission Income GL ----------------
        await glcode.clickcommissionIncomeButtonSearch();
        await apiValidator.handleApiAndGrid("/global/gl-list/CommissionIncomeGl", page.locator("#CommissionIncomeGl"), page.locator("input[formcontrolname='commissionIncomeGlName']"),"Commission Income GL List");

        // ------------------ API : Commission Expense GL ----------------
        await glcode.clickcommissionExpenseButtonSearch();
        await apiValidator.handleApiAndGrid("/global/gl-list/CommissionExpenseGl", page.locator("#CommissionExpenseGl"), page.locator("input[formcontrolname='commissionExpenseGlName']"),"Commission Expense GL List");

        // ------------------ API : Advance Tax GL ----------------
        await glcode.clickadvanceTaxButtonSearch();
        await apiValidator.handleApiAndGrid("/global/gl-list/AdvanceTaxGl", page.locator("#AdvanceTaxGl"), page.locator("input[formcontrolname='advanceTaxGlName']"),"Advance Tax GL List");

         // ------------------ API : Expense For Advance GL ----------------
        await glcode.clickexpenseForAdvanceButtonSearch();
        await apiValidator.handleApiAndGrid("/global/gl-list/ExpenseForAdvanceTaxGl", page.locator("#ExpenseForAdvanceTaxGl"), page.locator("input[formcontrolname='expenseForAdvanceGlName']"),"Expense For Advance GL List");



        await helper.clickSaveAndNextButton();
        await helper.AssertAndClickConfirmModal();
        
    });

    test("TC_05: Positive:(Notification & Other Configuration Tab) Should assert all visible texts in the Notifiation & Other Configuration Tab", async ({ page }) => {
        const global = new GlobalParameterSetupPage(page);
        const notification = new NotifcationConfigurationab(page);

        const helper = new Helper(page);
        const bankBaseUrl = process.env.BANK_BASEURL;


        await global.SearchNClickMenu("Global Parameter Setup");
        await global.clickSetupMenu();
        await global.clickGlobalParameterSetupMenu();
        const globalParameterDashboardUrl = `${bankBaseUrl}/#/mDabali/mobile-banking-management/setup/global-parameter-setup/basic-information`;
        await helper.assertURL(globalParameterDashboardUrl);
        await expect(page).toHaveTitle("Banking Portal");

        
        await global.assertGlobalparameterSetupTitleLabel("Global Parameter Setup");
        await global.assertBasicInformationLabel("Basic Information");
        await global.assertGLCodeLabel("GL Code");
        await global.assertNotificationLabel("Notification & Other Configuration");
        await global.assertSubscriptionLabel("Subscription Configuration");

        await notification.clickNotificationAndConfigurationTab();
        const notificationTabURL = `${bankBaseUrl}/#/mDabali/mobile-banking-management/setup/global-parameter-setup/notification`;
        await helper.assertURL(notificationTabURL);

        await notification.assertHeadingLabels();

        await notification.assertsmsAlertLocalLabel("SMS Alert Local");
        await notification.assertsmsAlertForCustomerRegistrationLabel("SMS Alert for Customer Registration");
        await notification.assertsmsAlertForOpeningAccountLabel("SMS Alert for Opening Account");
        await notification.assertsmsAlertForLoanReceiptLabel("SMS Alert for Loan Receipt");
        await notification.assertsmsAlertFoCollectionReceiptLabel("SMS Alert for Collection Receipt");
        await notification.assertsmsAlertForLoanDisburseLabel("SMS Alert for Loan Disburse");
        await notification.assertsmsAlertForLoanRepaymentLabel("SMS Alert for Loan Repayment");

        await notification.assertpinRequiredForDepositStatementLabel("PIN Required for Deposit Statement");
        await notification.assertpinRequiredForLoanStatementLabel("PIN Required for Loan Statement");

        await notification.assertshowDepositAccountLabel("Show Deposit Account");
        await notification.assertshowLoanAccountLabel("Show Loan Account");
        await notification.assertshowShareAccountLabel("Show Share Account");
        await notification.assertshowFixedDepositAccountLabel("Show Fixed Deposit Account");
        await notification.assertincludeBalanceInAlertLabel("Include Balance in Alert");
        await notification.assertshowAllDepositInStatementLabel("Show All Deposit in Statement");



       
        await page.waitForTimeout(2000);
    });


    test.only("TC_06: Positive:(Notification & Other Configuration Tab) Check, UnCheck all the Fields values", async ({ page }) => {
        const global = new GlobalParameterSetupPage(page);
        const notification = new NotifcationConfigurationab(page);

        const helper = new Helper(page);
        const bankBaseUrl = process.env.BANK_BASEURL;


        await global.SearchNClickMenu("Global Parameter Setup");
        await global.clickSetupMenu();
        await global.clickGlobalParameterSetupMenu();
        const globalParameterDashboardUrl = `${bankBaseUrl}/#/mDabali/mobile-banking-management/setup/global-parameter-setup/basic-information`;
        await helper.assertURL(globalParameterDashboardUrl);
        await expect(page).toHaveTitle("Banking Portal");

        await notification.clickNotificationAndConfigurationTab();
        const notificationTabURL = `${bankBaseUrl}/#/mDabali/mobile-banking-management/setup/global-parameter-setup/notification`;
        await helper.assertURL(notificationTabURL);

        await notification.randomizeCheckboxes();
        // await notification.assertCheckBoxForSMSAlertLocal();
        
        
        await helper.clickSaveAndNextButton();
        await helper.AssertAndClickConfirmModal();
       
        await page.waitForTimeout(2000);
    });

});



