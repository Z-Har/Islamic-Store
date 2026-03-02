import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import "./HomePage.css";

const CategoriesPage = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Check if user is logged in
        const token = localStorage.getItem("token");
        if (token) {
          setAuthToken(token);
          try {
            const res = await api.get("/user");
            setUser(res.data);
          } catch (error) {
            console.error("Auto-login failed:", error);
            localStorage.removeItem("token");
            setAuthToken(null);
          }
        }

        // Temporarily remove auth header for public endpoints
        const originalAuth = api.defaults.headers.common["Authorization"];
        delete api.defaults.headers.common["Authorization"];

        // Fetch categories and products for public view
        const [categoriesRes, productsRes] = await Promise.all([
          api.get("/categories"),
          api.get("/products")
        ]);
        setCategories(categoriesRes.data);
        setProducts(productsRes.data);

        // Restore auth header if it existed
        if (originalAuth) {
          api.defaults.headers.common["Authorization"] = originalAuth;
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const getCategoryProducts = (categoryId) => {
    return products.filter(product => product.category_id === categoryId);
  };

  const getCategoryIcon = (name) => {
    if (name.includes('Prayer Mats')) return '🕌';
    if (name.includes('Books')) return '📖';
    if (name.includes('Tasbih')) return '📿';
    if (name.includes('Clothing')) return '👔';
    if (name.includes('Attar')) return '🌹';
    return '📦';
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setAuthToken(null);
    setUser(null);
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner">Loading categories...</div>
      </div>
    );
  }

  return (
    <div className="categories-page">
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
            {user && (
              <Link to="/admin/dashboard" className="admin-link">
                <span className="admin-icon">⚙️</span>
                Admin Dashboard
              </Link>
            )}
          </nav>
        </div>
      </header>

      {/* Page Header */}
      <section className="page-header">
        <div className="container">
          <h1>Shop by Category</h1>
          <p>Browse our curated collection of Islamic products by category</p>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="categories-section">
        <div className="container">
          <div className="category-grid">
            {categories.map((category) => {
              const categoryProducts = getCategoryProducts(category.id);
              return (
                <div key={category.id} className="category-card">
                  <div className="category-header">
                    <div className="category-icon">
                      {getCategoryIcon(category.name)}
                    </div>
                    <h3>{category.name}</h3>
                    <span className="product-count">{categoryProducts.length} products</span>
                  </div>
                  <p>Explore our {category.name.toLowerCase()} collection</p>
                  
                  {/* Featured Products in Category */}
                  <div className="category-products">
                    {categoryProducts.slice(0, 3).map((product) => (
                      <div key={product.id} className="mini-product">
                        <img 
                          src={`https://picsum.photos/seed/${product.id}/80/80.jpg`}
                          alt={product.name}
                        />
                        <div className="mini-product-info">
                          <h4>{product.name}</h4>
                          <span className="mini-price">${product.price}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="category-actions">
                    <button 
                      className="view-category-btn"
                      onClick={() => setSelectedCategory(category)}
                    >
                      View All {categoryProducts.length} Products
                    </button>
                    <Link to={`/categories/${category.id}`} className="browse-category">
                      Browse Category
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Category Detail Modal */}
      {selectedCategory && (
        <div className="category-modal" onClick={() => setSelectedCategory(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{selectedCategory.name}</h2>
              <button 
                className="close-modal" 
                onClick={() => setSelectedCategory(null)}
              >
                ×
              </button>
            </div>
            <div className="modal-body">
              <div className="category-products-grid">
                {getCategoryProducts(selectedCategory.id).map((product) => (
                  <div key={product.id} className="product-card">
                    <div className="product-image">
                      <img 
                        src={`https://picsum.photos/seed/${product.id}/300/200.jpg`}
                        alt={product.name}
                      />
                    </div>
                    <div className="product-info">
                      <h3>{product.name}</h3>
                      <p className="product-description">{product.description}</p>
                      <div className="product-meta">
                        <span className="product-price">${product.price}</span>
                      </div>
                      <button className="add-to-cart">Add to Cart</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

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

export default CategoriesPage;
