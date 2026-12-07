import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { BookPage } from '../pages/BookPage';

/**
 * 問題② 既存POMの編集（2本）
 *
 * pages/BookPage.ts に必要なメソッドを追加して、下の2本を実装する。
 * - メソッド名・引数・戻り値の型は自分で決める。既存メソッドの書き方に揃える
 * - テストから page.getByTestId(...) などを直接呼ばず、POM経由で操作する
 */

test.describe('問題② 読了と削除', () => {
  let bookPage: BookPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    bookPage = new BookPage(page);
    await loginPage.goto();
    await loginPage.loginAsAdmin();
    await bookPage.navigate();
  });

  // 2-1 未読の書籍「データ分析入門」（id=4）のチェックを押すと、ステータスが「読了」になる
  test.fixme('2-1 未読の書籍を読了にできる', async () => {
  });

  // 2-2 書籍「AI時代の教育」（id=6）を削除すると、確認ダイアログで削除した後に
  //     一覧からその書籍が消え、書籍の件数が1件減る
  test.fixme('2-2 書籍を削除すると一覧から消える', async () => {
  });
});
