import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

// 模範解答
// 配布版の問題点:
//   1) expect(locator).toBeTruthy() は await も無く、Locator オブジェクトが「ある」ことしか見ていない。
//      エラーが表示されたかどうかは一切確かめていない（エラーが出なくても通る）
//   2) '.member-card' は CSS クラスに頼っている（data-testid を優先）。件数の確認自体は意味がある
// 直し方: エラーが表示されていること、追加ダイアログが閉じていないこと、著者が増えていないことを確かめる
test.describe('問題④ AIが書いたテストの検証', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.loginAsAdmin();
  });

  test('著者名が空なら著者を追加できない', async ({ page }) => {
    // Arrange
    await page.getByTestId('nav-authors').click();
    await page.getByTestId('add-author-btn').click();

    // Act
    await page.getByTestId('author-add-send').click();

    // Assert
    await expect(page.getByTestId('author-name-error')).toBeVisible();
    await expect(page.getByTestId('author-add-send')).toBeVisible();
    await expect(page.getByTestId('author-card-4')).toHaveCount(0);
  });
});
