import LoginPage from '../pageobjects/login.page.js'
import DashboardPage from '../pageobjects/dashboard.page.js'
import { validUser, invalidUser } from '../data/users.js'

describe('Innago portal - login', () => {
    beforeEach(async () => {
        await LoginPage.open()
    })

    it('should log in with valid credentials', async () => {
        await LoginPage.login(validUser.email, validUser.password)
        await expect(DashboardPage.pageHeading).toBeDisplayed()
    })

    it('should show an error for invalid credentials', async () => {
        await LoginPage.login(invalidUser.email, invalidUser.password)
        await expect(LoginPage.errorMessage).toBeDisplayed()
    })
})
