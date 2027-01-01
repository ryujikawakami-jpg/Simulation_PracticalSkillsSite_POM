import { Page, Locator } from '@playwright/test';

export class DisplayPage {
  readonly page: Page;
  readonly navDisplay: Locator;
  readonly saveButton: Locator;
  readonly resetButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.navDisplay = page.getByTestId('nav-display');
    this.saveButton = page.getByTestId('save-display-btn');
    this.resetButton = page.getByTestId('reset-display-btn');
  }

  async navigate() {
    await this.navDisplay.click();
  }

  toggleLocator(testId: string): Locator {
    return this.page.locator(`label:has([data-testid="${testId}"])`);
  }

  async setDarkMode(checked: boolean) {
    await this.toggleLocator('display-darkmode').setChecked(checked);
  }

  async setCompact(checked: boolean) {
    await this.toggleLocator('display-compact').setChecked(checked);
  }

  async setCover(checked: boolean) {
    await this.toggleLocator('display-cover').setChecked(checked);
  }

  async setRating(checked: boolean) {
    await this.toggleLocator('display-rating').setChecked(checked);
  }

  async setAnimation(checked: boolean) {
    await this.toggleLocator('display-animation').setChecked(checked);
  }

  async save() {
    await this.saveButton.click();
  }

  async reset() {
    await this.resetButton.click();
  }
}