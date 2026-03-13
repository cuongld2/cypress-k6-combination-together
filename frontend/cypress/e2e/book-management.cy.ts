import { bookPage } from '../pages';
import { setupApiCapture } from '../support/api-capture-hooks';

setupApiCapture();

const genres = [
  { id: 1, name: 'Fiction' },
  { id: 2, name: 'Non-Fiction' },
  { id: 3, name: 'Science Fiction' },
  { id: 4, name: 'Fantasy' },
  { id: 5, name: 'Mystery' },
  { id: 6, name: 'Thriller' },
  { id: 7, name: 'Romance' },
  { id: 8, name: 'Horror' },
  { id: 9, name: 'Biography' },
  { id: 10, name: 'History' },
  { id: 11, name: 'Self-Help' },
  { id: 12, name: 'Business' },
  { id: 13, name: 'Science' },
  { id: 14, name: 'Poetry' },
  { id: 15, name: 'Children' },
];

describe('Book Management - Create Book', () => {
  beforeEach(() => {
    cy.clearAllCookies();
    cy.clearAllLocalStorage();
    cy.intercept('GET', '**/genres', {
      statusCode: 200,
      body: genres,
    }).as('getGenres');
    bookPage.visit();
  });

  it('should create a new book and verify count increases by 1', () => {
    cy.wait('@getGenres').then(() => {
      const firstGenre = genres[0];

      bookPage.getBooks().then((booksResponse) => {
        const initialCount = booksResponse.body.length;

        bookPage
          .openCreateBookForm()
          .fillBookForm({
            title: 'The Great Gatsby',
            author: 'F. Scott Fitzgerald',
            publishedYear: '1925',
            genreId: firstGenre.id.toString(),
            genreName: firstGenre.name,
            description: 'A classic American novel set in the Jazz Age.',
          })
          .submitBook();

        cy.waitForApi('/books', 'POST').then(() => {
          bookPage.getBooks().then((updatedBooksResponse) => {
            const updatedCount = updatedBooksResponse.body.length;
            expect(updatedCount).to.eq(initialCount + 1);
          });
        });
      });
    });
  });

  // it('should display the created book in the list', () => {
  //   const firstGenre = genres[0];

  //   const testBook = {
  //     title: `Test Book ${Date.now()}`,
  //     author: 'Test Author',
  //     publishedYear: 2024,
  //     genreTypeId: firstGenre.id,
  //     description: 'Test description',
  //   };

  //   bookPage.createBook(testBook);

  //   bookPage.reloadAndWait().verifyBookExists(testBook.title, testBook.author);
  // });
});
