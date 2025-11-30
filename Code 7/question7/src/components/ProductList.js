import React, { useEffect, useState } from "react";
import { fetchProducts } from "../api/productApi";
import ProductCard from "./ProductCard";
import SkeletonCard from "./SkeletonCard";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  async function loadProducts() {
    try {
      setLoading(true);
      setError(null);

      const data = await fetchProducts();
      setProducts(data);
    } catch (err) {
      setError(err.message);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProducts();
  }, []);

  return (
    <div style={styles.wrapper}>
      <h2 style={styles.title}>Product List</h2>

      {loading && (
        <div>
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </div>
      )}

      {error && (
        <div style={styles.errorBox}>
          <p style={{ margin: 0 }}>{error}</p>
          <button style={styles.retryBtn} onClick={loadProducts}>
            Retry
          </button>
        </div>
      )}

      {!loading && !error && products.length === 0 && (
        <p style={styles.noData}>No products available.</p>
      )}

      {!loading && !error && (
        <div>
          {products.map((product) => (
            <ProductCard product={product} key={product.id} />
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  wrapper: {
    maxWidth: "700px",
    margin: "20px auto",
  },
  title: {
    marginBottom: "20px",
  },
  errorBox: {
    padding: "14px",
    background: "#fee2e2",
    border: "1px solid #fecaca",
    borderRadius: "8px",
    marginBottom: "20px",
  },
  retryBtn: {
    marginTop: "10px",
    padding: "8px 14px",
    background: "#dc2626",
    border: "none",
    color: "white",
    borderRadius: "6px",
    cursor: "pointer",
  },
  noData: {
    color: "#6b7280",
  },
};
