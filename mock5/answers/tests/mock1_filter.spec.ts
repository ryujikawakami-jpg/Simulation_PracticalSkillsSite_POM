import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { BookPage } from '../pages/BookPage';

// 模範解答
test.describe('問題① 書籍一覧の絞り込み', () => {
  let bookPage: BookPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    bookPage = new BookPage(page);
    await loginPage.goto();
    await loginPage.loginAsAdmin();
    await bookPage.navigate();
  });

  test('ジャンル「tech」かつ著者「山田」で絞り込むと、該当する1冊だけが表示される', async () => {
    // Act
    await bookPage.filterByGenre('tech');
    await bookPage.filterByAuthor('山田');

    // Assert
    await expect(bookPage.bookCards).toHaveCount(1);
    await expect(bookPage.bookTitle(1)).toHaveText('JavaScript入門');
  });

  // 別解（0件ケース）
  test('ジャンル「manga」かつ著者「山田」で絞り込むと、0件で空表示が出る', async () => {
    // Act
    await bookPage.filterByGenre('manga');
    await bookPage.filterByAuthor('山田');

    // Assert
    await expect(bookPage.emptyState).toBeVisible();
    await expect(bookPage.bookCards).toHaveCount(0);
  });
});
