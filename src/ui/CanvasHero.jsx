import React, { useEffect, useRef } from 'react'

export default function CanvasHero(){
  const ref = useRef()

  useEffect(()=>{
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    function resize(){
      canvas.width = canvas.clientWidth * devicePixelRatio
      canvas.height = 200 * devicePixelRatio
      draw()
    }

    function draw(){
      const w = canvas.width
      const h = canvas.height
      ctx.clearRect(0,0,w,h)
      // gradient background
      const g = ctx.createLinearGradient(0,0,w,h)
      g.addColorStop(0,'#1e3a8a')
      g.addColorStop(1,'#06b6d4')
      ctx.fillStyle = g
      ctx.fillRect(0,0,w,h)

      ctx.fillStyle = 'rgba(255,255,255,0.9)'
      ctx.font = `${24 * devicePixelRatio}px serif`
      ctx.fillText('', 20 * devicePixelRatio, 60 * devicePixelRatio)
      ctx.font = `${14 * devicePixelRatio}px serif`
      ctx.fillText('', 20 * devicePixelRatio, 100 * devicePixelRatio)
    }

    resize()
    window.addEventListener('resize', resize)
    return ()=> window.removeEventListener('resize', resize)
  },[])

  return (
    <section className="hero">
      <canvas ref={ref} className="hero-canvas" />
      <div className="hero-cta container">
        <h1>TechVista Commerce — Shop smarter</h1>
        <p>Curated tech products for modern businesses</p>
        <a href="/products" className="btn">Browse Products</a>
      </div>
    </section>
  )
}
