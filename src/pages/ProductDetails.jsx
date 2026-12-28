import { Link, useParams } from 'react-router-dom'
import useFetch from '../hooks/useFetch'
import { useCart } from '../context/CartContext'

export default function ProductDetails() {
  const { id } = useParams()
  const { data, loading, error } = useFetch(`https://dummyjson.com/products/${id}`)
  const { addToCart } = useCart()

  if (loading) return <p>Loading product...</p>
  if (error) return <p className="error">Could not load product: {error}</p>

  const { title, description, price, thumbnail, category, rating, stock } = data

  return (
    <>
      <Link to="/">← Back to products</Link>
      <section className="details">
        <img src={thumbnail} alt={title} />
        <div>
          <h1>{title}</h1>
          <p>{description}</p>
          <p>Category: {category} · Rating: {rating} · Stock: {stock}</p>
          <h2>${price}</h2>
          <button onClick={() => addToCart(data)}>Add to cart</button>
        </div>
      </section>
    </>
  )
}
