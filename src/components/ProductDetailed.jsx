import React from 'react'
import { useParams } from 'react-router-dom'
import product from "../data/data"
const ProductDetailed = () => {
    const {id}=useParams();
    const prod=product.find((pro)=>pro.id===Number(id))
    if(!prod){
        return <div>Product not found</div>
    }
  return (
    <div>
      <h1>{prod.title}</h1>
      <h1>{prod.description}</h1>
      <h1>{prod.price}</h1>
    </div>
  )
}

export default ProductDetailed
