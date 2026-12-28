import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

const methods = [
  { id: 'cod', label: 'Cash on Delivery', icon: '💵' },
  { id: 'card', label: 'Card', icon: '💳' },
  { id: 'wallet', label: 'JazzCash / Easypaisa', icon: '📱' }
]

export default function Cart() {
  const { cart, changeQty, removeItem, clearCart, total } = useCart()
  const [form, setForm] = useState({ name: '', email: '', address: '' })
  const [placed, setPlaced] = useState('')
  const [method, setMethod] = useState('cod')

  const handleChange = ({ target: { name, value } }) => setForm({ ...form, [name]: value })

  const handleSubmit = e => {
    e.preventDefault()
    setPlaced({ name: form.name, label: methods.find(m => m.id === method).label, total, id: `SE-${Date.now().toString().slice(-6)}` })
    clearCart()
  }

  if (cart.length === 0) {
    return placed ? (
      <section className="success">
        <div className="tick">✓</div>
        <h1>Order placed!</h1>
        <p>Thank you, <b>{placed.name}</b>. This is a demo, so no money was charged.</p>
        <dl>
          <div><dt>Order number</dt><dd>{placed.id}</dd></div>
          <div><dt>Payment</dt><dd>{placed.label}</dd></div>
          <div><dt>Total</dt><dd>${placed.total.toFixed(2)}</dd></div>
        </dl>
        <Link to="/" className="cta">Continue shopping</Link>
      </section>
    ) : (
      <p>Your cart is empty. <Link to="/">Browse products</Link></p>
    )
  }

  return (
    <>
      <h1>Your Cart</h1>
      {cart.map(({ id, title, price, qty, thumbnail }) => (
        <div className="row" key={id}>
          <img src={thumbnail} alt={title} />
          <span>{title}</span>
          <div>
            <button onClick={() => changeQty(id, -1)}>-</button>
            <b> {qty} </b>
            <button onClick={() => changeQty(id, 1)}>+</button>
          </div>
          <span>${(price * qty).toFixed(2)}</span>
          <button onClick={() => removeItem(id)}>Remove</button>
        </div>
      ))}
      <h2>Total: ${total.toFixed(2)}</h2>
      <form className="checkout" onSubmit={handleSubmit}>
        <input name="name" placeholder="Full name" value={form.name} onChange={handleChange} required />
        <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
        <input name="address" placeholder="Address" value={form.address} onChange={handleChange} required />
        <h3>Payment method</h3>
        <div className="methods">
          {methods.map(({ id, label, icon }) => (
            <label key={id} className={method === id ? 'method active' : 'method'}>
              <input type="radio" name="method" checked={method === id} onChange={() => setMethod(id)} />
              {icon} {label}
            </label>
          ))}
        </div>
        {method === 'card' && <p className="note">Demo test card: 4242 4242 4242 4242. Real card details are never asked for.</p>}
        {method === 'wallet' && <input type="tel" placeholder="Demo mobile number, e.g. 03000000000" pattern="03[0-9]{9}" required />}
        <button type="submit">Place demo order</button>
      </form>
    </>
  )
}
