import { Page, Locator } from '@playwright/test';

export class EmailPage {
  readonly page: Page;
  readonly navEmail: Locator;
  readonly currentEmail: Locator;
  readonly newEmail: Locator;
  readonly confirmEmail: Locator;
  readonly password: Locator;
  readonly saveButton: Locator;
  readonly cancelButton: Locator;
  readonly newEmailError: Locator;
  readonly confirmEmailError: Locator;
  readonly passwordError: Locator;
  readonly passwordWrongError: Locator;

  constructor(page: Page) {
    this.page = page;
    this.navEmail = page.getByTestId('nav-email');
    this.currentEmail = page.getByTestId('email-current');
    this.newEmail = page.getByTestId('email-new');
    this.confirmEmail = page.getByTestId('email-confirm');
    this.password = page.getByTestId('email-password');
    this.saveButton = page.getByTestId('save-email-btn');
    this.cancelButton = page.getByTestId('cancel-email-btn');
    this.newEmailError = page.locator('#email-new-error');
    this.confirmEmailError = page.locator('#email-confirm-error');
    this.passwordError = page.locator('#email-password-error');
    this.passwordWrongError = page.locator('#email-password-wrong');
  }

  async navigate() {
    await this.navEmail.click();
  }

  async fillForm(newEmail: string, confirmEmail: string, password: string) {
    await this.newEmail.fill(newEmail);
    await this.confirmEmail.fill(confirmEmail);
    await this.password.fill(password);
  }

  async save() {
    await this.saveButton.click();
  }

  async cancel() {
    await this.cancelButton.click();
  }
}