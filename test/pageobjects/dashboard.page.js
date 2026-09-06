import BasePage from './base.page.js'

/** Landing page after a successful Innago login. */
class DashboardPage extends BasePage {
    get userMenu() { return $('[data-testid="user-menu"]') }
    get pageHeading() { return $('h1') }

    async isLoaded() {
        return this.pageHeading.isDisplayed()
    }
}

export default new DashboardPage()
