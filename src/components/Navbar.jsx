import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Navbar() {
  const { count } = useCart()
  const [dark, setDark] = useState(false)

  useEffect(() => {
    document.body.classList.toggle('dark', dark)
  }, [dark])

  return (
    <nav>
      <Link to="/" className="brand">✦ ShopEasy</Link>
      <div className="actions">
        <button onClick={() => setDark(!dark)} aria-label="Toggle theme">{dark ? '☀️' : '🌙'}</button>
        <Link to="/cart">🛒 Cart <span className="badge">{count}</span></Link>
      </div>
    </nav>
  )
}
