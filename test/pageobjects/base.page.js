/**
 * Base class every page object extends.
 * Holds shared navigation + wait helpers so specs stay readable.
 */
export default class BasePage {
    open(path = '') {
        return browser.url(path)
    }

    async waitAndClick(element) {
        await element.waitForClickable()
        await element.click()
    }

    async waitAndSetValue(element, value) {
        await element.waitForDisplayed()
        await element.setValue(value)
    }
}
