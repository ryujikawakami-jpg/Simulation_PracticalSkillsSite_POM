import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

/**
 * 問題③ POMの新規作成（2本）
 *
 * メール変更画面（サイドバー「メール変更」）の POM を pages/ に新しく作り、下の2本を実装する。
 * 画面の要素は README の「メール変更画面」を参照。
 * - ファイル名・クラス名・メソッド名・戻り値の型は自分で決める
 * - エラー文言の一字一句までは確かめなくてよい。「どのエラーが出たか」と「変更されていないこと」を確かめる
 */

test.describe('問題③ メール変更', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.loginAsAdmin();
  });

  // 3-1 正常系: 正しい形式の新しいメールアドレス（確認も同じ）と、パスワード password で変更できる
  test.fixme('3-1 メールアドレスを変更できる', async () => {
  });

  // 3-2 異常系: 変更できないケースを1つ自分で選んで実装する。テスト名も自分で付ける
  //     実物で挙動を確かめてから選ぶこと（条件によってはエラーが出ないものもある）
  test.fixme('3-2 （選んだ異常系を表すテスト名に書き換える）', async () => {
  });
});
