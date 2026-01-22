import React,{useEffect,useState} from 'react'
import axios from 'axios';
export default function App() {
  const [products, setProducts] = useState([]);
  function fetchProducts(){
    axios.get("https://dummyjson.com/products")
      .then((response)=>{
        console.log(response.data.products);
        setProducts(response.data.products);
      })
      .catch((err)=>console.log(err));
  }
  return (
    <div style={{padding: '2rem'}}>
      <h1>Products</h1>
      <button onClick={fetchProducts}>fetch products</button>
      
      {products.length > 0 && (
        <div style={{marginTop: '2rem'}}>
          <h2>Found {products.length} products</h2>
          <ul style={{listStyle: 'none', padding: 0}}>
            {products.map(product => (
              <li key={product.id} style={{padding: '1rem', borderBottom: '1px solid #ddd', marginBottom: '0.5rem'}}>
                <h3>{product.title}</h3>
                <p><strong>Price:</strong> ${product.price}</p>
                <p><strong>Category:</strong> {product.category}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
