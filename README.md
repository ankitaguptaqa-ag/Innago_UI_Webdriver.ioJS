# Innago_UI_Webdriver.ioJS

UI automation for the Innago portal using WebdriverIO v9 + Mocha.

## Setup

```bash
npm install
cp .env.example .env   # then fill in BASE_URL and credentials
```

## Run

```bash
npm test              # all specs, headed Chrome
npm run test:headless # headless
npm run test:login    # single spec
npm run report        # allure report (needs allure CLI)
```

## Structure

```
wdio.conf.js            runner config, capabilities, reporters
test/specs/             test specs (*.e2e.js)
test/pageobjects/       page objects, all extend base.page.js
test/data/              test data / credentials from .env
```

Add a new page as `test/pageobjects/<name>.page.js` extending `BasePage`,
keep selectors as getters, and expose actions as methods.
