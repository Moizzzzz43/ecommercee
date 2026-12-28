import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function ProductCard({ product }) {
  const { addToCart } = useCart()
  const { id, title, price, thumbnail, rating } = product

  const [liked, setLiked] = useState(false)

  return (
    <article className="card">
      <button className="heart" onClick={() => setLiked(!liked)} aria-label="Like" aria-pressed={liked}>{liked ? '❤️' : '🤍'}</button>
      {product.discountPercentage >= 10 && <span className="sale">-{Math.round(product.discountPercentage)}%</span>}
      <Link to={`/product/${id}`}>
        <img src={thumbnail} alt={title} />
        <h3>{title}</h3>
      </Link>
      <p><strong className="price">${price}</strong> <span className="stars">★ {rating}</span></p>
      <button onClick={() => addToCart(product)}>Add to cart</button>
    </article>
  )
}
