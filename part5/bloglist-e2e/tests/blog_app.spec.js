const { test, expect, beforeEach, describe } = require('@playwright/test')
const { loginWith, createBlog } = require('./helper')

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
      await createBlog(page, 'title1', 'author1', 'url1')

      await expect(page.getByText('a new blog title1 by author1 added')).toBeVisible()
      await expect(page.getByText('title1 author1')).toBeVisible()
    })

    describe('when a blog is present', () => {
      beforeEach(async ({ page }) => {
        await createBlog(page, 'title1', 'author1', 'url1')
      })

      test('blog can be liked', async ({ page }) => {
        await page.getByRole('button', { name: 'view' }).click()
        await expect(page.getByText('likes 0')).toBeVisible()
        
        await page.getByRole('button', { name: 'like' }).click()
        await expect(page.getByText('likes 1')).toBeVisible()
      })

      test('the user who created a blog can delete it', async ({ page }) => {
        await page.getByRole('button', { name: 'view' }).click()

        page.once('dialog', async (dialog) => {
          await dialog.accept()
        })

        await page.getByRole('button', { name: 'remove' }).click()

        await expect(page.getByText('removed title1')).toBeVisible()
        await expect(page.getByText('title1 author1')).not.toBeVisible()
      })

      test('only the user who created a blog can delete it', async ({ page, request }) => {
        await page.getByRole('button', { name: 'view' }).click()
        await expect(page.getByRole('button', { name: 'remove' })).toBeVisible()

        await request.post('/api/users', {
          data: {
            name: 'test user2',
            username: 'tester2',
            password: 'pass'
          }
        })

        await page.getByRole('button', { name: 'logout' }).click()

        await loginWith(page, 'tester2', 'pass')
        await expect(page.getByText('test user2 logged in')).toBeVisible()

        await page.getByRole('button', { name: 'view' }).click()
        await expect(page.getByRole('button', { name: 'remove' })).not.toBeVisible()
      })
    })

    describe('when multiple blogs are present', () => {
      beforeEach(async ({ page }) => {
        await createBlog(page, 'title1', 'author1', 'url1')
        await createBlog(page, 'title2', 'author2', 'url2')
        await createBlog(page, 'title3', 'author3', 'url3')
      })

      test('blogs are arranged in descending order of likes', async ({ page }) => {
        const blog2 = page.getByTestId('blog').filter({ hasText: 'title2 author2' })
        const blog3 = page.getByTestId('blog').filter({ hasText: 'title3 author3' })

        await blog2.getByRole('button', { name: 'view' }).click()
        await blog2.getByRole('button', { name: 'like' }).click()
        await expect(blog2.getByText('likes 1')).toBeVisible()
        await blog2.getByRole('button', { name: 'like' }).click()
        await expect(blog2.getByText('likes 2')).toBeVisible()

        await blog3.getByRole('button', { name: 'view' }).click()
        await blog3.getByRole('button', { name: 'like' }).click()
        await expect(blog3.getByText('likes 1')).toBeVisible()

        const blogs = page.getByTestId('blog')
        await expect(blogs.nth(0)).toContainText('title2 author2')
        await expect(blogs.nth(1)).toContainText('title3 author3')
        await expect(blogs.nth(2)).toContainText('title1 author1')
      })
    })
  })
})