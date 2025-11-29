import { Page } from '@playwright/test';
import fs from 'fs';

interface Step {
  name: string;
  screenshotPath: string;
}

export class ManualHelper {
  private steps: Step[] = [];
  private folder: string;

  constructor(folder = 'manual') {
    this.folder = folder;
    if (!fs.existsSync(folder)) fs.mkdirSync(folder);
  }

  async captureStep(page: Page, name: string) {
    const filename = `${this.folder}/${Date.now()}-${name.replace(/\s+/g, '_')}.png`;
    await page.screenshot({ path: filename });
    this.steps.push({ name, screenshotPath: filename });
  }

  saveStepsJson() {
    fs.writeFileSync(`${this.folder}/manualSteps.json`, JSON.stringify(this.steps, null, 2));
  }

  getSteps() {
    return this.steps;
  }
}
