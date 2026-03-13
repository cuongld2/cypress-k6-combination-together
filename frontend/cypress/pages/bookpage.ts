class BookPage {
  private get createBookButton() {
    return cy.getByTestId('create-book-button');
  }

  private get bookTitleInput() {
    return cy.getByTestId('book-title-input');
  }

  private get bookAuthorInput() {
    return cy.getByTestId('book-author-input');
  }

  private get bookYearInput() {
    return cy.getByTestId('book-year-input');
  }

  private get bookGenreSelect() {
    return cy.getByTestId('book-genre-select');
  }

  private get bookDescriptionInput() {
    return cy.getByTestId('book-description-input');
  }

  private get bookSubmitButton() {
    return cy.getByTestId('book-submit-button');
  }

  private get bookList() {
    return cy.getByTestId('book-list');
  }

  private get emptyBookList() {
    return cy.getByTestId('empty-book-list');
  }

  visit() {
    cy.visit('/');
    this.waitForPageLoad();
    return this;
  }

  waitForPageLoad() {
    cy.get('body').should('not.contain', 'Awakening the Masterpieces');
    cy.get('[data-testid="book-list"], [data-testid="empty-book-list"]').should('exist');
    return this;
  }

  openCreateBookForm() {
    this.createBookButton.click();
    return this;
  }

  fillBookForm(book: {
    title: string;
    author: string;
    publishedYear: string;
    genreId: string | number;
    genreName: string;
    description: string;
  }) {
    this.bookTitleInput.type(book.title);
    this.bookAuthorInput.type(book.author);
    this.bookYearInput.type(book.publishedYear);
    cy.getByTestId('book-genre-select')
      .should('be.visible')
      .select(book.genreName);
    this.bookDescriptionInput.type(book.description);
    return this;
  }

  submitBook() {
    this.bookSubmitButton.click();
    return this;
  }

  getBooks() {
    return cy.waitForApi('/books', 'GET');
  }

  createBook(book: {
    title: string;
    author: string;
    genreTypeId: number;
    publishedYear: number;
    description: string;
  }) {
    const apiUrl = (Cypress.expose('apiUrl') as unknown as string) || 'http://localhost:3001';
    return cy.request('POST', `${apiUrl}/books`, book);
  }

  verifyBookExists(title: string, author: string) {
    this.bookList
      .should('exist')
      .and('contain.text', title)
      .and('contain.text', author);
    return this;
  }

  reloadAndWait() {
    cy.reload();
    this.waitForPageLoad();
    return this;
  }
}

export const bookPage = new BookPage();
