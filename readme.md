Clean install (if dependencies are broken) ------> npm install

Install Playwright browsers -------> npx playwright install


commands to run the specific files
for Loginpage:------ npx cucumber-js tests/Features/login.feature
for orderfood:------npx cucumber-js tests/Features/orderFood.feature import tests/stepDefinitions/**/*.js --import tests/hooks/**/*.js


After changing it
Save the file.
Press Ctrl + Shift + P.
Run Developer: Reload Window.

---

## Playwright Test & AI Test Agents Integration

This framework now integrates the official **Playwright AI Test Agents** (**Planner**, **Generator**, and **Healer**) alongside the existing Cucumber BDD suite.

- **Repository Rules:** See [AGENTS.md](./AGENTS.md)
- **Full Agentic Workflow & Setup Guide:** See [AI-AGENTS-GUIDE.md](./AI-AGENTS-GUIDE.md)
- **Test Plans & Healing Reports:** `specs/` (`specs/login.plan.md`, `specs/login.healing-report.md`)
- **Playwright Specs & Fixtures:** `tests/e2e/`, `tests/fixtures/testFixtures.js`, `tests/seed.spec.js`, `tests/seeds/authenticated.seed.spec.js`

### Quick Commands (Windows PowerShell: use `npm.cmd` / `npx.cmd`)

```powershell
# Playwright Test runner
npm.cmd run pw:list
npm.cmd run pw:seed
npm.cmd run pw:login
npm.cmd run pw:test
npm.cmd run pw:report

# Existing Cucumber BDD suite (preserved)
npm.cmd run login
npm.cmd run smoke

# Combined Allure Report
npm.cmd run allure:generate
npm.cmd run allure:open
```
