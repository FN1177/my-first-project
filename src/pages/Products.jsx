import React from 'react'
import Pic1 from '../assets/iphone.jpeg'
import Airpod from '../assets/airpod.jpeg'
import Watch from '../assets/applewatchnew.jpeg'

const products = [
  {id:1, name:'Iphone 13 pro max', price:'$8000', img:Pic1},
  {id:2, name:'Airpods', price:'$600', img:Airpod},
  {id:3, name:'Apple Smart Watch ', price:'$3400', img:Watch},
]

export default function Products(){
  return (
    <div className="page products-page container">
      <h2>Products</h2>
      <p>Browse our curated selection of tech essentials — hand-picked for quality and value.</p>
      <div className="product-grid">
        {products.map(p => (
          <article className="product" key={p.id}>
            <img src={p.img} alt={p.name} style={{width:'100%',borderRadius:8,objectFit:'cover',height:120}}/>
            <h4>{p.name}</h4>
            <p className="price">{p.price}</p>
            <p className="muted">Free shipping over $50 • 30-day returns</p>
            <button className="btn">Add to Cart</button>
          </article>
        ))}
      </div>
    </div>
  )
}
