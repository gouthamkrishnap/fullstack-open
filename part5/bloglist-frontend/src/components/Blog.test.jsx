import { render, screen } from '@testing-library/react'
import Blog from './Blog'

test('renders blog title and author by default but not URL or likes', () => {
  const blog = {
    title: 'testTitle',
    author: 'testAuthor',
    url: 'testUrl',
    likes: 0
  }

  render(<Blog blog={blog}/>)

  screen.getByText('testTitle testAuthor')

  const url = screen.queryByText('testUrl')
  expect(url).toBeNull()

  const likes = screen.queryByText('likes', { exact: false })
  expect(likes).toBeNull()
})