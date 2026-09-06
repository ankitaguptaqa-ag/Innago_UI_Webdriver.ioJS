import 'dotenv/config'

export const validUser = {
    email: process.env.INNAGO_EMAIL,
    password: process.env.INNAGO_PASSWORD
}

export const invalidUser = {
    email: 'not-a-real-user@example.com',
    password: 'WrongPassword123!'
}
