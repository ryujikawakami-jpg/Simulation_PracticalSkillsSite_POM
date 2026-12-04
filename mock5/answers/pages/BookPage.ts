import { Page, Locator } from '@playwright/test';

export type GenreFilter = 'all' | 'fiction' | 'non-fiction' | 'tech' | 'manga';
export type AuthorFilter = 'all' | '山田' | '中村' | '高橋' | 'unknown';

/**
 * 書籍一覧画面
 *
 * - 一覧の中身を確かめるときは、ここが返す Locator を expect に渡す。
 *   例: await expect(bookPage.bookCards).toHaveCount(3);
 * - 問題② では、このクラスにメソッドを追加する。
 */
export class BookPage {
  readonly page: Page;
  readonly searchInput: Locator;
  readonly genreFilter: Locator;
  readonly authorFilter: Locator;
  readonly addBookButton: Locator;
  readonly bookCards: Locator;
  readonly emptyState: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchInput   = page.getByTestId('search-input');
    this.genreFilter   = page.getByTestId('filter-genre');
    this.authorFilter  = page.getByTestId('filter-author');
    this.addBookButton = page.getByTestId('add-book-btn');
    this.bookCards     = page.getByTestId('book-card');
    this.emptyState    = page.getByTestId('empty-state');
  }

  async navigate(): Promise<void> {
    await this.page.getByTestId('nav-books').click();
  }

  async search(keyword: string): Promise<void> {
    await this.searchInput.fill(keyword);
  }

  async filterByGenre(genre: GenreFilter): Promise<void> {
    await this.genreFilter.selectOption(genre);
  }

  async filterByAuthor(author: AuthorFilter): Promise<void> {
    await this.authorFilter.selectOption(author);
  }

  bookTitle(id: number): Locator {
    return this.page.getByTestId(`book-title-${id}`);
  }

  bookStatus(id: number): Locator {
    return this.page.getByTestId(`book-status-${id}`);
  }

  bookAuthor(id: number): Locator {
    return this.page.getByTestId(`book-author-${id}`);
  }

  async clickEdit(id: number): Promise<void> {
    await this.page.getByTestId(`edit-btn-${id}`).click();
  }

  // ── 問題② 模範解答 ──
  async toggleRead(id: number): Promise<void> {
    await this.page.getByTestId(`read-check-${id}`).click();
  }

  async deleteBook(id: number): Promise<void> {
    await this.page.getByTestId(`delete-btn-${id}`).click();
    await this.page.getByTestId('confirm-delete').click();
  }
}
