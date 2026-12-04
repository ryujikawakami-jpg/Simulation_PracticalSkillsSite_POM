import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { EmailPage } from '../pages/EmailPage';

// 模範解答
test.describe('問題③ メール変更', () => {
  let emailPage: EmailPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    emailPage = new EmailPage(page);
    await loginPage.goto();
    await loginPage.loginAsAdmin();
    await emailPage.navigate();
  });

  test('3-1 メールアドレスを変更できる', async () => {
    // Act
    await emailPage.changeEmail('new@example.com', 'password');

    // Assert
    await expect(emailPage.toast).toHaveText('メールアドレスを変更しました');
    await expect(emailPage.currentEmail).toHaveValue('new@example.com');
  });

  test('3-2 パスワードが違うとメールアドレスを変更できない', async () => {
    // Act
    await emailPage.changeEmail('new@example.com', 'wrongpass');

    // Assert
    await expect(emailPage.passwordWrongError).toBeVisible();
    await expect(emailPage.toast).toBeHidden();
  });
});
