import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import Logo from '../assets/logo.svg'

export default function NavBar() {
	const linkClass = ({isActive}) => isActive ? 'active' : ''
	return (
		<header className="nav">
			<div className="nav-inner container">
				<Link to="/" className="brand">
					<img src={Logo} alt="TechVista" style={{height:30}} />
				</Link>
				<nav className="links">
					<NavLink to="/" end className={linkClass}>Home</NavLink>
					<NavLink to="/products" className={linkClass}>Products</NavLink>
					<NavLink to="/services" className={linkClass}>Services</NavLink>
					<NavLink to="/about" className={linkClass}>About</NavLink>
					<NavLink to="/contact" className={linkClass}>Contact</NavLink>
				</nav>
			</div>
		</header>
	)
}

