import React from 'react'
import CanvasHero from '../ui/CanvasHero'
import IphonePic from '../assets/iphone.jpeg'
import AirpodPic from '../assets/airpod.jpeg'
import WatchPic from '../assets/applewatchnew.jpeg'

const featured = [
  { id: 1, name: 'iPhone 13 Pro Max', desc: 'Powerful performance and stunning display.', img: IphonePic, price: '$8000' },
  { id: 2, name: 'AirPods', desc: 'Wireless audio with great sound.', img: AirpodPic, price: '$600' },
  { id: 3, name: 'Apple Watch', desc: 'Stay connected and track your health.', img: WatchPic, price: '$3400' },
]

export default function Home() {
  return (
    <div className="page home-page">
      <CanvasHero />
      <section className="intro container">
        <h2>Welcome to TechVista Commerce</h2>
        <p>Your one-stop shop for curated tech products, fast delivery, and expert support.</p>
      </section>

      <section className="featured container">
        <h3>Featured Products</h3>
        <div className="cards">
          {featured.map(item => (
            <article className="card" key={item.id}>
              <div className="thumb">
                <img
                  src={item.img}
                  alt={item.name}
                  style={{ width: '100%', height: 140, objectFit: 'cover', borderRadius: 8 }}
                  loading="lazy"
                />
              </div>
              <h4>{item.name}</h4>
              <p>{item.desc}</p>
              <p className="price">{item.price}</p>
              <button className="btn">View</button>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
