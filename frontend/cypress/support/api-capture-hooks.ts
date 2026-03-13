export interface ApiRequestInfo {
  url: string;
  method: string;
  requestHeaders: Record<string, string>;
  requestBody: unknown;
  responseStatusCode: number;
}

export function setupApiCapture() {
  let allApiRequests: ApiRequestInfo[] = [];

  before(() => {
    cy.task('clearApiCallsFile');
  });

  beforeEach(() => {
    cy.intercept('**', (req) => {
      if (!req.url.startsWith('http://localhost')) {
        return;
      }

      const requestData: ApiRequestInfo = {
        url: req.url,
        method: req.method,
        requestHeaders: req.headers as Record<string, string>,
        requestBody: req.body,
        responseStatusCode: 0,
      };
      allApiRequests.push(requestData);

      req.reply((res) => {
        const index = allApiRequests.findIndex(
          (r) => r.url === req.url && r.method === req.method && r.responseStatusCode === 0,
        );
        if (index > -1) {
          allApiRequests[index].responseStatusCode = res.statusCode;
        }
      });
    });
  });

  after(() => {
    cy.task('saveApiCalls', allApiRequests).then(() => {
      cy.log('API calls saved to api-calls.json');
    });
  });
}
