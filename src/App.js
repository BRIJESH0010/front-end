import { useEffect, useState } from "react";

const BASE_URL = "https://back-end-k5zp.onrender.com";

function App() {
  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState("");
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch products from backend
  useEffect(() => {
    fetch(`${BASE_URL}/products`)
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error(err));
  }, []);

  // Get recommendations
  const handleSearch = async () => {
    if (!query) return;

    setLoading(true);

    try {
      const res = await fetch(`${BASE_URL}/recommend`, {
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
      <h1 style={{ textAlign: "center" }}>
         AI Product Recommendation System
      </h1>

      {/* Input Section */}
      <div style={{ textAlign: "center", marginBottom: 20 }}>
        <input
          style={{
            padding: "10px",
            width: "250px",
            marginRight: "10px",
            borderRadius: "5px"
          }}
          type="text"
          placeholder="e.g. phone under 500"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <button
          style={{ padding: "10px 15px" }}
          onClick={handleSearch}
        >
          Search
        </button>
      </div>

      {loading && <p>⏳ Getting recommendations...</p>}

      {/* All Products */}
      <h3>All Products</h3>
      <div style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
        {products.map(p => (
          <div
            key={p.id}
            style={{
              border: "1px solid #ddd",
              padding: "15px",
              borderRadius: "10px",
              width: "180px",
              boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
            }}
          >
            <h4>{p.name}</h4>
            <p> {p.price}</p>
            <p>📦 {p.category}</p>
          </div>
        ))}
      </div>

      {/* Recommendations */}
      <h3 style={{ marginTop: 30 }}>Recommended Products</h3>
      <div style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
        {recommendations.length > 0 ? (
          recommendations.map((p, i) => (
            <div
              key={i}
              style={{
                border: "2px solid green",
                padding: "15px",
                borderRadius: "10px",
                width: "180px",
                background: "#f0fff0"
              }}
            >
              <h4>{p.name}</h4>
              <p> {p.price}</p>
            </div>
          ))
        ) : (
          <p>No recommendations yet</p>
        )}
      </div>
    </div>
  );
}

export default App;