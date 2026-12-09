import React from 'react'
import { Link } from 'react-router-dom'

const Notfoungpage = () => {
  return (
    <div>
        <h1>404 - Page not found</h1>
        <p>The page your looking for doesn't exist</p>
        <Link to = "/"> Go Back to Dashboard </Link>
    </div>
  )
}

export default Notfoungpage