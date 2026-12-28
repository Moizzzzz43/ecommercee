import { useState } from 'react'
import ProductCard from '../components/ProductCard'
import useFetch from '../hooks/useFetch'

export default function Home() {
  const { data, loading, error } = useFetch('https://dummyjson.com/products?limit=100')
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [sort, setSort] = useState('default')

  if (loading) return <p>Loading products...</p>
  if (error) return <p className="error">Could not load products: {error}</p>

  const { products } = data
  const categories = [...new Set(products.map(p => p.category))]

  const visible = products
    .filter(p => category === 'all' || p.category === category)
    .filter(p => p.title.toLowerCase().includes(search.trim().toLowerCase()))

  const sorted = [...visible].sort((a, b) => {
    if (sort === 'low') return a.price - b.price
    if (sort === 'high') return b.price - a.price
    return 0
  })

  return (
    <>
      <header className="hero">
        <h1>Find something you love</h1>
        <p>Browse, filter and add to your cart in seconds.</p>
      </header>
      <form className="filters" onSubmit={e => e.preventDefault()}>
        <input aria-label="Search" placeholder="Search products" value={search} onChange={e => setSearch(e.target.value)} />
        <select aria-label="Sort" value={sort} onChange={e => setSort(e.target.value)}>
          <option value="default">Sort by</option>
          <option value="low">Price: low to high</option>
          <option value="high">Price: high to low</option>
        </select>
      </form>
      <div className="chips">
        {['all', ...categories].map(c => (
          <button key={c} className={category === c ? 'chip on' : 'chip'} onClick={() => setCategory(c)}>
            {c.replaceAll('-', ' ')}
          </button>
        ))}
      </div>
      {sorted.length === 0 ? (
        <p>No products match your search.</p>
      ) : (
        <div className="grid">
          {sorted.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </>
  )
}
