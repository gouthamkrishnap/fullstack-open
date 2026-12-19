import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Blog from './Blog'

const blog = {
  title: 'testTitle',
  author: 'testAuthor',
  url: 'testUrl',
  likes: 0
}

test('renders blog title and author by default but not URL or likes', () => {
  render(<Blog blog={blog}/>)

  screen.getByText('testTitle testAuthor')

  const url = screen.queryByText('testUrl')
  expect(url).toBeNull()

  const likes = screen.queryByText('likes', { exact: false })
  expect(likes).toBeNull()
})

test('shows blog URL and number of likes when button is clicked', async () => {
  render(<Blog blog={blog}/>)

  const user = userEvent.setup()
  const button = screen.getByText('view')

  await user.click(button)

  screen.getByText('testUrl')
  screen.getByText('likes 0')
})

test('clicking like button twice calls handler twice', async () => {
  const handleLike = vi.fn()
  render(<Blog blog={blog} handleLike={handleLike}/>)

  const user = userEvent.setup()

  const view = screen.getByText('view')
  await user.click(view)

  const button = screen.getByText('like')
  await user.click(button)
  await user.click(button)

  expect(handleLike.mock.calls).toHaveLength(2)
})
