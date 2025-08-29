import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import './App.css';



const ProductCatalog = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios
      .get("https://dummyjson.com/products")
      .then((res) => {
        setProducts(res.data.products);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
        setError("Failed to fetch products");
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading products...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="container">
      <h1 className="title">Product Catalog</h1>
      <p className="subtitle">Discover amazing products</p>
      <div className="grid">
        {products.map((product) => (
          <div key={product.id} className="card">
            <img
              src={product.images[0]}
              alt={product.title || "Product Image"}
            />
            <h3>{product.title}</h3>
            <p className="desc">{product.description.substring(0, 80)}...</p>
            <p className="price">${product.price}</p>
            <Link to={`/product/${product.id}`}>
              <button>View Details</button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductCatalog;
