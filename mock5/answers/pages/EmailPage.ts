import { Page, Locator } from '@playwright/test';

export class EmailPage {
  readonly page: Page;
  readonly currentEmail: Locator;
  readonly newEmailInput: Locator;
  readonly confirmEmailInput: Locator;
  readonly passwordInput: Locator;
  readonly saveButton: Locator;
  readonly cancelButton: Locator;
  readonly newEmailError: Locator;
  readonly confirmMismatchError: Locator;
  readonly passwordRequiredError: Locator;
  readonly passwordWrongError: Locator;
  readonly toast: Locator;

  constructor(page: Page) {
    this.page = page;
    this.currentEmail          = page.getByTestId('email-current');
    this.newEmailInput         = page.getByTestId('email-new');
    this.confirmEmailInput     = page.getByTestId('email-confirm');
    this.passwordInput         = page.getByTestId('email-password');
    this.saveButton            = page.getByTestId('save-email-btn');
    this.cancelButton          = page.getByTestId('cancel-email-btn');
    this.newEmailError         = page.getByTestId('email-new-error');
    this.confirmMismatchError  = page.getByTestId('email-confirm-error');
    this.passwordRequiredError = page.getByTestId('email-password-error');
    this.passwordWrongError    = page.getByTestId('email-password-wrong');
    this.toast                 = page.getByTestId('toast');
  }

  async navigate(): Promise<void> {
    await this.page.getByTestId('nav-email').click();
  }

  async changeEmail(newEmail: string, password: string, confirm: string = newEmail): Promise<void> {
    await this.newEmailInput.fill(newEmail);
    await this.confirmEmailInput.fill(confirm);
    await this.passwordInput.fill(password);
    await this.saveButton.click();
  }
}
