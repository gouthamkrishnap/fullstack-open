import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Blog from './Blog'
import { beforeEach } from 'vitest'

beforeEach(() => {
  const blog = {
    title: 'testTitle',
    author: 'testAuthor',
    url: 'testUrl',
    likes: 0
  }

  render(<Blog blog={blog}/>)
})

test('renders blog title and author by default but not URL or likes', () => {
  screen.getByText('testTitle testAuthor')

  const url = screen.queryByText('testUrl')
  expect(url).toBeNull()

  const likes = screen.queryByText('likes', { exact: false })
  expect(likes).toBeNull()
})

test('shows blog URL and number of likes when button is clicked',async () => {
  const user = userEvent.setup()
  const button = screen.getByText('view')

  await user.click(button)

  screen.getByText('testUrl')
  screen.getByText('likes 0')
})