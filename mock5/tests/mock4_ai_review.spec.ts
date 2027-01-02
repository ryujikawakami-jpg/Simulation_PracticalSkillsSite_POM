import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

/**
 * 問題④ AIが書いたテストの検証（1本）
 *
 * 下のテストは、AIに「著者名が空なら著者を追加できないことを確かめるテストを書いて」と頼んで
 * 出てきたものです。実行すると pass します。
 * 1. 確かめたいことを本当に確かめているかを調べる
 * 2. 問題点をPR本文に書く（どの行が、なぜダメか）
 * 3. 正しく確かめられるように直す（直した後も pass すること）。この問題はPOMを使わなくてよい
 */

test.describe('問題④ AIが書いたテストの検証', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.loginAsAdmin();
  });

  test('著者名が空なら著者を追加できない', async ({ page }) => {
   // Arrange
    await page.getByTestId('nav-authors').click();
    const authorCards = page.locator('.member-card');
    await expect(authorCards).toHaveCount(3);
    await page.getByTestId('add-author-btn').click();

    // Act
    await page.getByTestId('author-add-send').click();

    // Assert
    await expect(page.getByText('著者名を入力してください')).toBeVisible();
    await expect(authorCards).toHaveCount(3);
    await expect(page.getByTestId('author-add-send')).toBeVisible();
  });
});
