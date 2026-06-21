import React from 'react'
import product from '../data/data'
import {Link} from 'react-router-dom'
const Products = () => {
  return (
    <div className='Container'>
     <div className='grid'>
      {
        product.map((pro)=>
            (
            <div className='card' key={pro.id}>
                <h1>{pro.title}</h1>
                <Link to={`/products/${pro.id}`}>View</Link>
            </div>
            )
    )
      }
     </div>
    </div>
  )
}

export default Products
