import { useEffect, useState } from 'react'
import './App.css'
import ProductCard from './component/ProductCard'

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(True);

  const fetchProduct = async () => {
    const apiurl = "https://fake-store-api.mock.beeceptor.com/api/products"

    try {
      setLoading(true);
      const response = await fetch(apiurl)

      if (!response.ok) {
        throw new Error(`Network response was ok`);
      }
      const data = await response.json();
      setProducts(data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    fetchProducts();
  }, []);
  return (
    <>
      <h1>HardeyTech</h1>
      <div>
        {loading ? (
          <p>Loading products...</p>
        ) : (
          <div classname="products-grid">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                name={product.name}
                description={product.description}
                price={product.price}
                image={product.image}
              />
            ))}
          </div>
        )}
      </div>
    </>
  )
}

export default App
