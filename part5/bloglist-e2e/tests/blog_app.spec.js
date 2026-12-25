const { test, expect, beforeEach, describe } = require('@playwright/test')

describe('Blog app', () => {
  beforeEach(async ({ page, request }) => {
    await request.post('/api/testing/reset')
    await request.post('/api/users', {
      data: {
        name: 'test user',
        username: 'tester1',
        password: 'pass'
      }
    })

    await page.goto('/')
  })

  test('Login form is shown', async ({ page }) => {
    await expect(page.getByText('log in to application')).toBeVisible()
    await expect(page.getByLabel('username')).toBeVisible()
    await expect(page.getByLabel('password')).toBeVisible()
    await expect(page.getByRole('button', { name: 'login' })).toBeVisible()
  })

  describe('Login', () => {
    test('succeeds with correct credentials', async ({ page }) => {
      await page.getByLabel('username').fill('tester1')
      await page.getByLabel('password').fill('pass')
      await page.getByRole('button', { name: 'login' }).click()

      await expect(page.getByText('test user logged in')).toBeVisible()
      await expect(page.getByText('wrong username or password')).not.toBeVisible()
    })
    test('fails with wrong credentials', async ({ page }) => {
      await page.getByLabel('username').fill('tester1')
      await page.getByLabel('password').fill('fail')
      await page.getByRole('button', { name: 'login' }).click()

      await expect(page.getByText('wrong username or password')).toBeVisible()
      await expect(page.getByText('test user logged in')).not.toBeVisible()
    })
  })
})