import { test } from '@playwright/test';
import { Helper } from '../utils/helper';
import { LoginPage } from '../pages/LoginPage';
import { ManualHelper } from '../utils/manualHelper';
import dotenv from 'dotenv';
dotenv.config();

test.describe('Login Module', () => {
  test('TC_02: Positive - Successful login', async ({ page }) => {
    const bankBaseUrl = process.env.BANK_BASEURL!;
    const loginUrl = `${bankBaseUrl}#/auth/login`;
    const bankUsername = process.env.BANK_USERNAME!;
    const bankPassword = process.env.BANK_PASSWORD!;

    const helper = new Helper(page);
    const login = new LoginPage(page);
    const manual = new ManualHelper();

    await helper.visitPage(loginUrl);
    await manual.captureStep(page, 'Open Login Page');

    await login.loginCredentials(bankUsername, bankPassword);
    await manual.captureStep(page, 'Enter Credentials & Click Login');

    await helper.assertURL(`${bankBaseUrl}/#/mDabali/dashboard`);
    await login.assertUsername(bankUsername);
    await manual.captureStep(page, 'Dashboard Loaded & Username Verified');

    manual.saveStepsJson(); // save JSON for reporter
  });
});
