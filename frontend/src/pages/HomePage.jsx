import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import { setAuthToken } from "../api";
import Cart from "../components/Cart.jsx";
import { useCart } from "../context/CartContext.jsx";
import "./HomePage.css";

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchData = async () => {
      try {
        console.log('Starting HomePage data fetch...');
        
        // Check if user is logged in
        const token = localStorage.getItem("token");
        console.log('Token found:', !!token);
        
        if (token) {
          setAuthToken(token);
          try {
            console.log('Fetching user data...');
            const res = await api.get("/user");
            console.log('User data fetched:', res.data);
            setUser(res.data);
          } catch (error) {
            console.error("Auto-login failed:", error);
            localStorage.removeItem("token");
            setAuthToken(null);
          }
        }

        // Fetch products and categories for public view
        // Temporarily remove auth header for public endpoints
        const originalAuth = api.defaults.headers.common["Authorization"];
        delete api.defaults.headers.common["Authorization"];
        
        console.log('Fetching products and categories...');
        const [productsRes, categoriesRes] = await Promise.all([
          api.get("/products"),
          api.get("/categories")
        ]);
        console.log('Products fetched:', productsRes.data);
        console.log('Categories fetched:', categoriesRes.data);
        setProducts(productsRes.data);
        setCategories(categoriesRes.data);

        // Restore auth header if it existed
        if (originalAuth) {
          api.defaults.headers.common["Authorization"] = originalAuth;
        }
      } catch (error) {
        console.error("Error fetching data:", error);
        console.error("Error response:", error.response?.data);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setAuthToken(null);
    setUser(null);
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner">Loading...</div>
      </div>
    );
  }

  return (
    <div className="home-page">
      {/* Header */}
      <header className="header">
        <div className="container">
          <Link to="/" className="logo">🕌 Islamic Store</Link>
          <nav className="nav">
            <Link to="/">Home</Link>
            <Link to="/products">Products</Link>
            <Link to="/categories">Categories</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
            <Cart />
            {user && (
              <Link to="/admin/dashboard" className="admin-link">
                <span className="admin-icon">⚙️</span>
                Admin Dashboard
              </Link>
            )}
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="container">
          <div className="hero-content">
            <h1>Welcome to Islamic Store</h1>
            <p>Discover authentic Islamic products for your spiritual journey</p>
            <Link to="/products" className="cta-button">Shop Now</Link>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section id="categories" className="categories">
        <div className="container">
          <h2>Shop by Category</h2>
          <div className="category-grid">
            {categories.map((category) => (
              <div key={category.id} className="category-card">
                <div className="category-icon">
                  {category.name.includes('Prayer Mats') && '🕌'}
                  {category.name.includes('Books') && '📖'}
                  {category.name.includes('Tasbih') && '📿'}
                  {category.name.includes('Clothing') && '👔'}
                  {category.name.includes('Attar') && '🌹'}
                </div>
                <h3>{category.name}</h3>
                <p>Browse our {category.name.toLowerCase()} collection</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section id="products" className="featured-products">
        <div className="container">
          <h2>Featured Products</h2>
          <div className="product-grid">
            {products.slice(0, 6).map((product) => (
              <div key={product.id} className="product-card">
                <div className="product-image">
                  <img 
                    src={product.image || `/api/placeholder/300/200`} 
                    alt={product.name}
                    onError={(e) => {
                      e.target.src = `https://picsum.photos/seed/${product.id}/300/200.jpg`;
                    }}
                  />
                </div>
                <div className="product-info">
                  <h3>{product.name}</h3>
                  <p className="product-description">{product.description}</p>
                  <div className="product-meta">
                    <span className="product-category">{product.category?.name}</span>
                    <span className="product-price">${product.price}</span>
                  </div>
                  <button 
                    className="add-to-cart"
                    onClick={() => addToCart(product)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="container">
          <div className="about-content">
            <div className="about-text">
              <h2>About Our Store</h2>
              <p>
                We are dedicated to providing high-quality Islamic products that support your faith and daily practices. 
                From prayer essentials to educational materials, our carefully curated selection ensures authenticity and value.
              </p>
              <p>
                Our mission is to make Islamic products accessible to everyone, fostering spiritual growth and connection 
                through quality goods and exceptional service.
              </p>
            </div>
            <div className="about-image">
              <img src="https://picsum.photos/seed/islamic-store/400/300.jpg" alt="Islamic Store" />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container">
          <h2>Contact Us</h2>
          <div className="contact-content">
            <div className="contact-info">
              <h3>Get in Touch</h3>
              <p>📧 Email: info@islamicstore.com</p>
              <p>📞 Phone: +1 (555) 123-4567</p>
              <p>📍 Address: 123 Islamic Street, City, State 12345</p>
            </div>
            <div className="contact-form">
              <h3>Send us a Message</h3>
              <form>
                <input type="text" placeholder="Your Name" required />
                <input type="email" placeholder="Your Email" required />
                <textarea placeholder="Your Message" rows="4" required></textarea>
                <button type="submit">Send Message</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>Islamic Store</h3>
              <p>Your trusted source for authentic Islamic products</p>
            </div>
            <div className="footer-section">
              <h4>Quick Links</h4>
              <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/products">Products</Link></li>
                <li><Link to="/categories">Categories</Link></li>
                <li><Link to="/about">About</Link></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Customer Service</h4>
              <ul>
                <li><Link to="/contact">Contact Us</Link></li>
                <li><a href="#shipping">Shipping Info</a></li>
                <li><a href="#returns">Returns</a></li>
                <li><a href="#faq">FAQ</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Follow Us</h4>
              <div className="social-links">
                <a href="#">📘 Facebook</a>
                <a href="#">📷 Instagram</a>
                <a href="#">🐦 Twitter</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 Islamic Store. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
