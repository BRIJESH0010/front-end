import logo from './logo.svg';
import { useState, useEffect } from 'react';
import './App.css';

function App() {
 const [products, setProducts] = useState([]);
  const [query, setQuery] = useState("");
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);

  
  useEffect(() => {
    fetch("http://localhost:5000/products")
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error(err));
  }, []);

  

  const handleSearch = async () => {
    if (!query) return;

    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/recommend", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ query })
      });

      const data = await res.json();
      setRecommendations(data.result || []);
    } catch (err) {
      console.error(err);
    }

    setLoading(false);
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>AI Product Recommendation System</h2>

      <input
        type="text"
        placeholder="e.g. phone under 500"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{ marginRight: 10 }}
      />

      <button onClick={handleSearch}>Search</button>

      {loading && <p>Loading...</p>}

      <h3>All Products</h3>
      <ul>
        {products.map(p => (
          <li key={p.id}>
            {p.name} - {p.price}
          </li>
        ))}
      </ul>

      <h3>Recommended Products</h3>
      <ul>
        {recommendations.length > 0 ? (
          recommendations.map((p, i) => (
            <li key={i}>
              {p.name} - {p.price}
            </li>
          ))
        ) : (
          <p>No recommendations yet</p>
        )}
      </ul>
    </div>
  );
}

export default App;