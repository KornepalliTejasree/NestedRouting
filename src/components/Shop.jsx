import React from 'react'
import { Outlet,Link } from 'react-router-dom'

const Shop = () => {
  return (
    <div>
       
      Shop
     <Link to="men"><li>Men</li></Link>
     <Link to="women"><li>Women</li></Link>
     <Outlet/>
    </div>
  )
}

export default Shop
