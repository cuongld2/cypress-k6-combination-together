import { defineConfig } from 'cypress';
import cypressEnv from './cypress.env.json';
import { setupApiCaptureTasks } from './cypress/support/api-capture';

const env = process.env.CYPRESS_ENV || 'dev';
const envConfig = cypressEnv[env as keyof typeof cypressEnv] || cypressEnv.dev;

export default defineConfig({
  e2e: {
    baseUrl: envConfig.baseUrl,
    supportFile: 'cypress/support/e2e.ts',
    specPattern: 'cypress/e2e/**/*.cy.{js,jsx,ts,tsx}',
    viewportWidth: 1280,
    viewportHeight: 720,
    defaultCommandTimeout: 10000,
    requestTimeout: 10000,
    responseTimeout: 10000,
    video: false,
    screenshotOnRunFailure: true,
    expose: {
      apiUrl: envConfig.apiUrl,
      environment: env,
    },
    setupNodeEvents(on) {
      setupApiCaptureTasks(on);
    },
  },
});
