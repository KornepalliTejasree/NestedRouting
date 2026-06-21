import React from 'react'
import {NavLink} from 'react-router-dom'
const Navbar = () => {
  return (
    <div>
      <NavLink to="/"><li>Home</li></NavLink>
      <NavLink to="/products"><li>Products</li></NavLink>
      <NavLink to="/about"><li>About</li></NavLink>
      <NavLink to="/shop"><li>Shop</li></NavLink>
    </div>
  )
}

export default Navbar
