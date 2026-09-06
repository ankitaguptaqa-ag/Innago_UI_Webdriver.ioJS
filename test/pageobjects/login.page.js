import BasePage from './base.page.js'

/**
 * Innago portal login page.
 * NOTE: selectors below are placeholders - verify them against the live
 * portal and update once, then every spec picks up the change.
 */
class LoginPage extends BasePage {
    get inputEmail() { return $('#Email') }
    get inputPassword() { return $('#Password') }
    get btnSubmit() { return $('button[type="submit"]') }
    get errorMessage() { return $('.validation-summary-errors') }

    async login(email, password) {
        await this.waitAndSetValue(this.inputEmail, email)
        await this.waitAndSetValue(this.inputPassword, password)
        await this.waitAndClick(this.btnSubmit)
    }

    open() {
        return super.open('/Account/Login')
    }
}

export default new LoginPage()
