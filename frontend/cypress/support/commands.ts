/* eslint-disable @typescript-eslint/no-namespace */
/// <reference types="cypress" />

declare global {
  namespace Cypress {
    interface Chainable {
      getByTestId(testId: string): Chainable<JQuery<HTMLElement>>;
      waitForApi(path: string, method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH'): Chainable;
      createBookViaAPI(book: {
        title: string;
        author: string;
        genreTypeId: number;
        publishedYear?: number;
        description?: string;
      }): Chainable;
      getBooksCount(): Chainable<number>;
    }
  }
}

Cypress.Commands.add('getByTestId', { prevSubject: 'optional' }, (subject, testId: string) => {
  if (subject) {
    return cy.wrap(subject).find(`[data-testid="${testId}"]`);
  }
  return cy.get(`[data-testid="${testId}"]`);
});

const getApiUrl = () => (Cypress.expose('apiUrl') as unknown as string) || 'http://localhost:3001';

Cypress.Commands.add('waitForApi', (path: string, method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH' = 'GET') => {
  const apiUrl = getApiUrl();
  return cy.request({
    method,
    url: `${apiUrl}${path}`,
    failOnStatusCode: false,
  });
});

Cypress.Commands.add('createBookViaAPI', (book: {
  title: string;
  author: string;
  genreTypeId: number;
  publishedYear?: number;
  description?: string;
}) => {
  const apiUrl = getApiUrl();
  return cy.request('POST', `${apiUrl}/books`, book);
});

Cypress.Commands.add('getBooksCount', () => {
  const apiUrl = getApiUrl();
  return cy.request('GET', `${apiUrl}/books`).then((response) => {
    return response.body.length;
  });
});

export {};
