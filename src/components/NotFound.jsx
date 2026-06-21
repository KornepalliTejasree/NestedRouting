import React from 'react'
import {NavLink} from 'react-router-dom'
const NotFound = () => {
  return (
    <div>
      Page not found.Please go to Home
      <NavLink to="/">Home</NavLink>
    </div>
  )
}

export default NotFound
