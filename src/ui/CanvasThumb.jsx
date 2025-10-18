import React, { useEffect, useRef } from 'react'

export default function CanvasThumb(){
  const ref = useRef()
  useEffect(()=>{
    const c = ref.current
    if (!c) return
    const ctx = c.getContext('2d')
    if (!ctx) return
    const size = 120
    // guard for environments where devicePixelRatio may be undefined (SSR/tests)
    const dpr = (typeof window !== 'undefined' && window.devicePixelRatio) ? window.devicePixelRatio : 1
    c.width = size * dpr
    c.height = size * dpr
    c.style.width = `${size}px`
    c.style.height = `${size}px`
    ctx.scale(dpr, dpr)
    // simple product-like circle
    ctx.fillStyle = '#f3f4f6'
    ctx.fillRect(0,0,size,size)
    ctx.fillStyle = '#111827'
    ctx.beginPath()
    ctx.arc(size/2, size/2, 32, 0, Math.PI*2)
    ctx.fill()
  },[])

  return <canvas ref={ref} className="thumb-canvas" />
}
