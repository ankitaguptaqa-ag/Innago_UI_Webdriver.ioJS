import 'dotenv/config'

export const config = {
    runner: 'local',

    specs: ['./test/specs/**/*.e2e.js'],
    exclude: [],

    maxInstances: 1,

    capabilities: [{
        browserName: 'chrome',
        'goog:chromeOptions': {
            args: [
                '--disable-gpu',
                '--no-sandbox',
                '--disable-dev-shm-usage',
                '--window-size=1920,1080',
                ...(process.env.HEADLESS === 'true' ? ['--headless=new'] : [])
            ]
        }
    }],

    logLevel: 'error',
    bail: 0,

    // Set BASE_URL in .env to the real Innago portal host.
    baseUrl: process.env.BASE_URL,

    waitforTimeout: 15000,
    connectionRetryTimeout: 120000,
    connectionRetryCount: 3,

    framework: 'mocha',
    reporters: [
        'spec',
        ['allure', {
            outputDir: 'allure-results',
            disableWebdriverStepsReporting: false,
            disableWebdriverScreenshotsReporting: false
        }]
    ],

    mochaOpts: {
        ui: 'bdd',
        timeout: 90000
    },

    afterTest: async function (test, context, { passed }) {
        if (!passed) {
            await browser.takeScreenshot()
        }
    }
}
