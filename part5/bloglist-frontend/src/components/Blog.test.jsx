import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Blog from './Blog'

const blog = {
  title: 'testTitle',
  author: 'testAuthor',
  url: 'testUrl',
  likes: 3,
  user: {
    'username': 'testuser',
    'name': 'Test User'
  }
}

const testUser = {
  'username': 'testuser2',
  'name': 'Test User2',
}

test('renders blog information and likes count but buttons are not displayed', () => {
  render(<Blog blog={blog} user={null}/>)

  screen.getByText('testTitle')
  screen.getByText('by testAuthor')
  screen.getByText('testUrl')
  screen.getByText('likes 3')
  screen.getByText('Added by Test User')

  const likeButton = screen.queryByRole('button', { name: 'like' })
  expect(likeButton).toBeNull()

  const removeButton = screen.queryByRole('button', { name: 'remove' })
  expect(removeButton).toBeNull()
})

test('shows like button when Authenticated but not blog creator', async () => {
  const mockHandler = vi.fn()

  render(<Blog blog={blog} user={testUser} handleLike={mockHandler}/>)
  const user = userEvent.setup()

  const likeButton = screen.getByRole('button', { name: 'like' })
  await user.click(likeButton)
  await user.click(likeButton)
  expect(mockHandler.mock.calls).toHaveLength(2)

  const removeButton = screen.queryByRole('button', { name: 'remove' })
  expect(removeButton).toBeNull()
})

test('shows remove button when Authenticated and blog creator', async () => {
  const mockHandler = vi.fn()

  render(<Blog blog={blog} user={blog.user} handleRemoveBlog={mockHandler}/>)
  const user = userEvent.setup()

  screen.getByRole('button', { name: 'like' })
  const removeButton = screen.getByRole('button', { name: 'remove' })
  await user.click(removeButton)
  expect(mockHandler.mock.calls).toHaveLength(1)
  expect(mockHandler.mock.calls[0][0]).toEqual(blog)
})
