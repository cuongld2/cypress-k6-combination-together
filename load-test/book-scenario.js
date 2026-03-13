import http from 'k6/http';
import { check, sleep } from 'k6';
import { Rate, Trend } from 'k6/metrics';

const BASE_URL = __ENV.BASE_URL || 'http://localhost:3001';
const API_BASE_URL = `${BASE_URL}/api`;

const errorRate = new Rate('errors');
const getBooksDuration = new Trend('get_books_duration');
const getQuoteDuration = new Trend('get_quote_duration');
const createBookDuration = new Trend('create_book_duration');

export const options = {
  scenarios: {
    smoke: {
      executor: 'per-vu-iterations',
      vus: 1,
      iterations: 1,
      maxDuration: '30s',
    },
    load: {
      executor: 'ramping-vus',
      startVUs: 0,
      stages: [
        { duration: '30s', target: 10 },
        { duration: '1m', target: 10 },
        { duration: '30s', target: 0 },
      ],
      gracefulRampDown: '10s',
    },
  },
  thresholds: {
    http_req_duration: ['p(95)<500'],
    errors: ['rate<0.1'],
  },
};

const THINK_TIME_POST = 10;
const THINK_TIME_DELETE = 3;

function getRandomBookPayload() {
  const genres = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];
  const titles = [
    'The Great Gatsby',
    '1984',
    'To Kill a Mockingbird',
    'Pride and Prejudice',
    'The Catcher in the Rye',
  ];
  const authors = [
    'F. Scott Fitzgerald',
    'George Orwell',
    'Harper Lee',
    'Jane Austen',
    'J.D. Salinger',
  ];
  const descriptions = [
    'A classic American novel set in the Jazz Age.',
    'A dystopian social science fiction novel.',
    'A novel about racial injustice in the Deep South.',
    'A romantic novel of manners.',
    'A story about teenage alienation and loss of innocence.',
  ];

  return {
    title: titles[Math.floor(Math.random() * titles.length)],
    author: authors[Math.floor(Math.random() * authors.length)],
    publishedYear: 1900 + Math.floor(Math.random() * 125),
    genreTypeId: genres[Math.floor(Math.random() * genres.length)],
    description: descriptions[Math.floor(Math.random() * descriptions.length)],
  };
}

export function setup() {
  // const response = http.get(`${API_BASE_URL}/genres`);
  // check(response, {
  //   'setup: genres endpoint is reachable': (r) => r.status === 200,
  // });
  return { authenticated: true };
}

export default function (data) {
  // const getGenresRes = http.get(`${API_BASE_URL}/genres`, {
  //   tags: { name: 'GetGenres' },
  // });

  // getGenresDuration.add(getGenresRes.timings.duration);

  // const getGenresSuccess = check(getGenresRes, {
  //   'GET /genres - status is 200': (r) => r.status === 200,
  //   'GET /genres - response has body': (r) => r.body.length > 0,
  // });

  // errorRate.add(getGenresSuccess ? 0 : 1);

  // sleep(1);

  const getBooksRes = http.get(`${API_BASE_URL}/books`, {
    tags: { name: 'GetBooks' },
  });

  getBooksDuration.add(getBooksRes.timings.duration);

  const getBooksSuccess = check(getBooksRes, {
    'GET /books - status is 200': (r) => r.status === 200,
    'GET /books - response has body': (r) => r.body.length > 0,
  });

  errorRate.add(getBooksSuccess ? 0 : 1);

  sleep(1);

  const getQuoteRes = http.get(`${API_BASE_URL}/quotes/random`, {
    tags: { name: 'GetQuote' },
  });

  getQuoteDuration.add(getQuoteRes.timings.duration);

  const getQuoteSuccess = check(getQuoteRes, {
    'GET /quotes/random - status is 200': (r) => r.status === 200,
  });

  errorRate.add(getQuoteSuccess ? 0 : 1);

  sleep(THINK_TIME_POST);

  const createBookPayload = getRandomBookPayload();

  const createBookRes = http.post(
    `${API_BASE_URL}/books`,
    JSON.stringify(createBookPayload),
    {
      headers: {
        'Content-Type': 'application/json',
      },
      tags: { name: 'CreateBook' },
    },
  );

  createBookDuration.add(createBookRes.timings.duration);

  const createBookSuccess = check(createBookRes, {
    'POST /books - status is 201': (r) => r.status === 201,
    'POST /books - response has id': (r) => {
      try {
        const body = JSON.parse(r.body);
        return body.id !== undefined;
      } catch {
        return false;
      }
    },
  });

  errorRate.add(createBookSuccess ? 0 : 1);

  if (createBookSuccess) {
    let createdBookId;
    try {
      const body = JSON.parse(createBookRes.body);
      createdBookId = body.id;
    } catch {
      createdBookId = null;
    }

    if (createdBookId) {
      sleep(1);

      const verifyBooksRes = http.get(`${API_BASE_URL}/books`, {
        tags: { name: 'VerifyBooks' },
      });

      const verifySuccess = check(verifyBooksRes, {
        'GET /books after create - status is 200': (r) => r.status === 200,
      });

      errorRate.add(verifySuccess ? 0 : 1);
    }
  }
}

export function handleSummary(data) {
  return {
    'stdout': textSummary(data),
    'summary.json': JSON.stringify(data.metrics, null, 2),
  };
}

function textSummary(data) {
  const { http_req_duration, errors, get_books_duration, get_quote_duration, create_book_duration } = data.metrics;
  
  let output = '\n=== Load Test Summary ===\n\n';
  output += `HTTP Request Duration (p95): ${http_req_duration?.values?.['p(95)']?.toFixed(2) || 'N/A'}ms\n`;
  output += `Error Rate: ${((errors?.values?.rate) || 0 * 100).toFixed(2)}%\n\n`;
  output += 'Custom Metrics:\n';
  output += `  - Get Books Avg: ${get_books_duration?.values?.avg?.toFixed(2) || 'N/A'}ms\n`;
  output += `  - Get Quote Avg: ${get_quote_duration?.values?.avg?.toFixed(2) || 'N/A'}ms\n`;
  output += `  - Create Book Avg: ${create_book_duration?.values?.avg?.toFixed(2) || 'N/A'}ms\n`;
  
  return output;
}
