// Playwright configuration. The site is built for the GitHub Pages sub-path and served under it,
// so every test also checks base-path compatibility.
const { defineConfig } = require('@playwright/test');
const PORT = 4175;
module.exports = defineConfig({
  testDir: 'tests',
  timeout: 60000,
  fullyParallel: true,
  reporter: [['list'], ['json', { outputFile: 'test-results/results.json' }]],
  use: { baseURL: `http://localhost:${PORT}/CPHWeb/v3/`, trace: 'off', viewport: { width: 1440, height: 900 } },
  webServer: {
    command: `NEWS_DIR=tests/fixtures/news BASE=/CPHWeb/v3/ node build.js && PREFIX=/CPHWeb/v3 PORT=${PORT} node serve.js`,
    url: `http://localhost:${PORT}/CPHWeb/v3/en/`,
    reuseExistingServer: false,
    timeout: 120000,
  },
});
