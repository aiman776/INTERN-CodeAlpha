import "./Home.css";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard"; // path sahi rakho
import { useEffect, useState } from "react";
import axios from "axios";

export const Home = () => {
  const [products, setProducts] = useState([]);

useEffect(() => {
  const fetchProducts = async () => {
    try {
      const { data } = await axios.get("/api/products"); // backend endpoint

      // Fix: ensure data is array
      setProducts(Array.isArray(data) ? data : data.products || []);

      console.log("Fetched products:", data); // optional, debug ke liye
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  fetchProducts();
}, []);



  return (
    <>
      {/* Hero Section 1 */}
      <div className="hero-section">
        <div className="overlay">
          <h1 className="hero-title">
            Smart Shopping, Better Choices
          </h1>

          <p className="hero-subtitle">
            Discover quality products at the best prices.
            <br />
            Browse, add to cart, and place your order easily with our
            simple and secure shopping experience.
          </p>

          <div className="hero-buttons">
            <Link to="/products" className="btn btn-green">
              Shop Now
            </Link>

            <Link to="/cart" className="btn btn-dark">
              View Cart
            </Link>
          </div>
        </div>
      </div>

      {/* Products Section */}
 {/* Products Section */}
<section className="products-section">
  <h2>Our Products</h2>

  {products.length === 0 ? (
    <p>Loading products...</p>
  ) : (
    <div className="products-grid">
      {Array.isArray(products) && products.map((product) => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>
  )}
</section>

      {/* Hero Section 2 */}
      <section className="hero">
        <div className="hero-inner-s2">
          <h1 className="hero-title-s2">
            Everything You Need, In One Place
          </h1>

          <p className="hero-sub">
            Explore a wide range of products carefully selected
            to meet your daily needs.  
            From quality items to affordable prices, our store
            makes online shopping fast, easy, and reliable.
            <br />
            <br />
            “Simple shopping, trusted service.”
          </p>

          <Link to="/products" className="btn btn-green">
            Explore Products
          </Link>
        </div>
      </section>
    </>
  );
};
