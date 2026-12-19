import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import BlogForm from './BlogForm'

test('form calls handler with correct details', async () => {
  const mockHandler = vi.fn()
  render(<BlogForm createBlog={mockHandler}/>)

  const user = userEvent.setup()

  const titleInput = screen.getByLabelText('title:')
  const authorInput = screen.getByLabelText('author:')
  const urlInput = screen.getByLabelText('url:')
  await user.type(titleInput, 'title1')
  await user.type(authorInput, 'author1')
  await user.type(urlInput, 'url1')

  const button = screen.getByText('create')
  await user.click(button)

  expect(mockHandler.mock.calls).toHaveLength(1)
  expect(mockHandler.mock.calls[0][0]).toEqual({
    title: 'title1',
    author: 'author1',
    url: 'url1'
  })
})