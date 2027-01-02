import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { BookPage } from '../pages/BookPage';

/**
 * 問題① テスト設計＋AAA（1本）
 *
 * 対象: 書籍一覧の絞り込み（ジャンル / 著者 / キーワード検索）
 * 1. サイトを触って、テスト観点を4つ以上洗い出し、PR本文に表で書く（期待結果は実物で確かめた結果）
 * 2. 自動化するものを1つ選び、理由をPR本文に書く（条件を2つ以上組み合わせるケース か 0件になるケース）
 * 3. 選んだ観点を AAA で実装する。test.fixme を test に変え、テスト名は自分で付ける
 */

test.describe('問題① 書籍一覧の絞り込み', () => {
  let bookPage: BookPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    bookPage = new BookPage(page);
    await loginPage.goto();
    await loginPage.loginAsAdmin();
    await bookPage.navigate();
  });

  test('ジャンル fiction と著者 山田 の組み合わせで0件メッセージが表示される', async ({ page }) => {
    // Arrange
    const genreSelect = page.locator('select').nth(0);
    const authorSelect = page.locator('select').nth(1);

    // Act
    await genreSelect.selectOption('fiction');
    await authorSelect.selectOption('山田');

    // Assert
    await expect(page.getByText('書籍が見つかりません')).toBeVisible();
    await expect(page.getByText('条件を変えて検索してみてください')).toBeVisible();
  });
});