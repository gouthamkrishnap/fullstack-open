const { test, expect, beforeEach, describe } = require('@playwright/test')
const { loginWith } = require('./helper')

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
      await loginWith(page, 'tester1', 'pass')

      await expect(page.getByText('test user logged in')).toBeVisible()
      await expect(page.getByText('wrong username or password')).not.toBeVisible()
    })
    test('fails with wrong credentials', async ({ page }) => {
      await loginWith(page, 'tester1', 'fail')

      await expect(page.getByText('wrong username or password')).toBeVisible()
      await expect(page.getByText('test user logged in')).not.toBeVisible()
    })
  })

  describe('When logged in', () => {
    beforeEach(async ({ page }) => {
      await loginWith(page, 'tester1', 'pass')
    })

    test('a new blog can be created', async ({ page }) => {
      await page.getByRole('button', { name: 'new blog' }).click()
      await expect(page.getByText('create new')).toBeVisible()

      await page.getByLabel('title').fill('title1')
      await page.getByLabel('author').fill('author1')
      await page.getByLabel('url').fill('url1')
      await page.getByRole('button', { name: 'create' }).click()

      await expect(page.getByText('a new blog title1 by author1 added')).toBeVisible()
      await expect(page.getByText('title1 author1')).toBeVisible()
    })
  })
})