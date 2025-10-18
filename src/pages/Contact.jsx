import React, { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({name:'', email:'', message:''})
  const [sent, setSent] = useState(false)

  function handleChange(e){
    setForm({...form, [e.target.name]: e.target.value})
  }

  function handleSubmit(e){
    e.preventDefault()
    setSent(true)
    setTimeout(()=>setSent(false), 3000)
  }

  return (
    <div className="page contact-page container">
      <h2>Contact Us</h2>
      <p>Have questions? Send us a message and we'll respond within 24 hours.</p>
      <form className="contact-form" onSubmit={handleSubmit}>
        <label>Name<input name="name" value={form.name} onChange={handleChange} required/></label>
        <label>Email<input name="email" value={form.email} onChange={handleChange} type="email" required/></label>
        <label>Message<textarea name="message" value={form.message} onChange={handleChange} required/></label>
        <button className="btn" type="submit">Send</button>
        {sent && <p className="sent">Message sent (demo)</p>}
      </form>
      <aside className="contact-info">
        <h4>Office</h4>
        <p>123 Commerce St, Cityville</p>
        <p>Email: support@techvista.com</p>
      </aside>
    </div>
  )
}
