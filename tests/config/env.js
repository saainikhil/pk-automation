import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import loginData from '../testData/LoginData.json' with { type: 'json' };

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '../..');
const ENV_FILE_PATH = path.join(ROOT_DIR, '.env');

if (fs.existsSync(ENV_FILE_PATH) && typeof process.loadEnvFile === 'function') {
  try {
    process.loadEnvFile(ENV_FILE_PATH);
  } catch {
    // Ignore malformed or unreadable optional .env file and rely on process.env defaults.
  }
}

function normalizeBaseUrl(rawUrl) {
  return (rawUrl || 'https://peddammaskitchen.netlify.app').replace(/\/+$/, '');
}

const baseUrl = normalizeBaseUrl(process.env.BASE_URL);

const env = {
  name: process.env.TEST_ENV || 'qa',
  baseUrl,
  headless: process.env.PW_HEADLESS === 'true' || !!process.env.CI,
  slowMo: Number.isFinite(Number(process.env.PW_SLOW_MO)) ? Number(process.env.PW_SLOW_MO) : 0,
  allureResultsDir: process.env.ALLURE_RESULTS_DIR || 'allure-results',
  timeouts: {
    navigation: Number(process.env.NAVIGATION_TIMEOUT || 30_000),
    action: Number(process.env.ACTION_TIMEOUT || 10_000),
    expect: Number(process.env.EXPECT_TIMEOUT || 10_000),
  },
  /**
   * Resolves credentials from environment variables first, falling back to
   * non-production fixture data in tests/testData/LoginData.json when env vars are unset.
   */
  getCredentials(profile = 'VALID_USER') {
    if (profile === 'VALID_USER' && process.env.TEST_USERNAME && process.env.TEST_PASSWORD) {
      return {
        username: process.env.TEST_USERNAME,
        password: process.env.TEST_PASSWORD,
      };
    }

    if (profile === 'INVALID_USER' && process.env.TEST_USERNAME && process.env.TEST_INVALID_PASSWORD) {
      return {
        username: process.env.TEST_USERNAME,
        password: process.env.TEST_INVALID_PASSWORD,
      };
    }

    const entry = loginData[profile];
    if (!entry) {
      throw new Error(`Unknown credential profile "${profile}" in LoginData.json`);
    }

    return {
      username: entry.username,
      password: entry.password,
    };
  },
};

export default env;
