import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { BookPage } from '../pages/BookPage';

// 模範解答
test.describe('問題② 読了と削除', () => {
  let bookPage: BookPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    bookPage = new BookPage(page);
    await loginPage.goto();
    await loginPage.loginAsAdmin();
    await bookPage.navigate();
  });

  test('2-1 未読の書籍を読了にできる', async () => {
    // Act
    await bookPage.toggleRead(4);

    // Assert
    await expect(bookPage.bookStatus(4)).toHaveText('読了');
  });

  test('2-2 書籍を削除すると一覧から消える', async () => {
    // Arrange
    const before = await bookPage.bookCards.count();

    // Act
    await bookPage.deleteBook(6);

    // Assert
    await expect(bookPage.bookCards).toHaveCount(before - 1);
    await expect(bookPage.bookTitle(6)).toHaveCount(0);
  });
});
