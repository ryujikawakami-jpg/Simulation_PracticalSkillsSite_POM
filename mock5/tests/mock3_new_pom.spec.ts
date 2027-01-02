import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { EmailChangePage } from '../pages/EmailChangePage';

test.describe('問題③ メール変更', () => {
  let emailChangePage: EmailChangePage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    emailChangePage = new EmailChangePage(page);
    await loginPage.goto();
    await loginPage.loginAsAdmin();
    await emailChangePage.navigate();
  });

  // 3-1 正常系: 正しい形式の新しいメールアドレス（確認も同じ）と、パスワード password で変更できる
  test('3-1 メールアドレスを変更できる', async () => {
    // Act
    await emailChangePage.changeEmail('admin1@example.com', 'password', 'admin1@example.com');

    // Assert
    await expect(emailChangePage.currentEmail).toHaveValue('admin1@example.com');
    await expect(emailChangePage.toast).toContainText('メールアドレスを変更しました');
  });

  // 3-2 異常系: 変更できないケースを1つ自分で選んで実装する。テスト名も自分で付ける
  //     実物で挙動を確かめてから選ぶこと（条件によってはエラーが出ないものもある）
  test('3-2 パスワードが誤っている場合は変更できない', async () => {
   // Arrange
    const newEmail = 'admin1@example.com';
    const confirmEmail = 'admin2@example.com';
    const password = 'password';

    // Act
    await emailChangePage.changeEmail(newEmail, password, confirmEmail);

    // Assert
    await expect(emailChangePage.confirmMismatchError).toContainText('メールアドレスが一致しません');
    await expect(emailChangePage.currentEmail).toHaveValue('admin@example.com');
  });
});