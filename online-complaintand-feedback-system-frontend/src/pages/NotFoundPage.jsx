import { Link } from 'react-router'

function NotFoundPage() {
  return (
    <>
      <h2>Page not found</h2>
      <p>The page you requested does not exist.</p>
      <Link to="/">Back to Home</Link>
    </>
  )
}

export default NotFoundPage
