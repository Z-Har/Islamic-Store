import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";
import "./AdminDashboard.css";

const AdminDashboard = ({ user, onLogout }) => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalCategories: 0,
    totalOrders: 0,
    totalRevenue: 0
  });
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [showAddCategory, setShowAddCategory] = useState(false);
  const [showEditProduct, setShowEditProduct] = useState(false);
  const [showEditCategory, setShowEditCategory] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [editingCategory, setEditingCategory] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [productsRes, categoriesRes] = await Promise.all([
          api.get("/products"),
          api.get("/categories")
        ]);
        setProducts(productsRes.data);
        setCategories(categoriesRes.data);
        
        // Calculate stats
        setStats({
          totalProducts: productsRes.data.length,
          totalCategories: categoriesRes.data.length,
          totalOrders: productsRes.data.reduce((sum, p) => sum + (p.stock || 0), 0),
          totalRevenue: productsRes.data.reduce((sum, p) => sum + (p.price * (p.stock || 0)), 0)
        });
      } catch (err) {
        console.error(err);
        if (err.response?.status === 401) onLogout();
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [onLogout]);

  const handleLogout = async () => {
    console.log('Logout button clicked');
    try {
      console.log('Calling logout API...');
      await api.post("/logout");
      console.log('Logout API call successful');
    } catch (err) {
      console.error("Logout API error:", err);
    } finally {
      console.log('Clearing local storage and state...');
      localStorage.removeItem("token");
      setAuthToken(null);
      onLogout();
      console.log('Redirecting to login page...');
      navigate('/admin/login');
    }
  };

  const handleDeleteProduct = async (productId) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        await api.delete(`/products/${productId}`);
        setProducts(products.filter(p => p.id !== productId));
        // Update stats
        setStats(prev => ({
          ...prev,
          totalProducts: prev.totalProducts - 1
        }));
      } catch (err) {
        console.error("Error deleting product:", err);
        alert("Failed to delete product");
      }
    }
  };

  const handleDeleteCategory = async (categoryId) => {
    if (window.confirm("Are you sure you want to delete this category?")) {
      try {
        await api.delete(`/categories/${categoryId}`);
        setCategories(categories.filter(c => c.id !== categoryId));
        // Update stats
        setStats(prev => ({
          ...prev,
          totalCategories: prev.totalCategories - 1
        }));
      } catch (err) {
        console.error("Error deleting category:", err);
        alert("Failed to delete category");
      }
    }
  };

  const handleAddProduct = async (productData) => {
    try {
      const res = await api.post("/products", productData);
      const newProduct = res.data;
      setProducts([...products, newProduct]);
      // Update stats
      setStats(prev => ({
        ...prev,
        totalProducts: prev.totalProducts + 1,
        totalOrders: prev.totalOrders + (newProduct.stock || 0),
        totalRevenue: prev.totalRevenue + (newProduct.price * (newProduct.stock || 0))
      }));
      setShowAddProduct(false);
      return true;
    } catch (err) {
      console.error("Error adding product:", err);
      alert("Failed to add product");
      return false;
    }
  };

  const handleEditProduct = async (productData) => {
    try {
      const res = await api.put(`/products/${editingProduct.id}`, productData);
      const updatedProduct = res.data;
      setProducts(products.map(p => p.id === updatedProduct.id ? updatedProduct : p));
      // Update stats
      const oldProduct = products.find(p => p.id === updatedProduct.id);
      setStats(prev => ({
        ...prev,
        totalOrders: prev.totalOrders - (oldProduct?.stock || 0) + (updatedProduct.stock || 0),
        totalRevenue: prev.totalRevenue - (oldProduct?.price * (oldProduct?.stock || 0)) + (updatedProduct.price * (updatedProduct.stock || 0))
      }));
      setShowEditProduct(false);
      setEditingProduct(null);
      return true;
    } catch (err) {
      console.error("Error updating product:", err);
      alert("Failed to update product");
      return false;
    }
  };

  const handleAddCategory = async (categoryData) => {
    try {
      const res = await api.post("/categories", categoryData);
      const newCategory = res.data;
      setCategories([...categories, newCategory]);
      // Update stats
      setStats(prev => ({
        ...prev,
        totalCategories: prev.totalCategories + 1
      }));
      setShowAddCategory(false);
      return true;
    } catch (err) {
      console.error("Error adding category:", err);
      alert("Failed to add category");
      return false;
    }
  };

  const handleEditCategory = async (categoryData) => {
    try {
      const res = await api.put(`/categories/${editingCategory.id}`, categoryData);
      const updatedCategory = res.data;
      setCategories(categories.map(c => c.id === updatedCategory.id ? updatedCategory : c));
      setShowEditCategory(false);
      setEditingCategory(null);
      return true;
    } catch (err) {
      console.error("Error updating category:", err);
      alert("Failed to update category");
      return false;
    }
  };

  const openEditProduct = (product) => {
    setEditingProduct(product);
    setShowEditProduct(true);
  };

  const openEditCategory = (category) => {
    setEditingCategory(category);
    setShowEditCategory(true);
  };

  const closeAddProduct = () => {
    setShowAddProduct(false);
  };

  const closeEditProduct = () => {
    setShowEditProduct(false);
    setEditingProduct(null);
  };

  const closeAddCategory = () => {
    setShowAddCategory(false);
  };

  const closeEditCategory = () => {
    setShowEditCategory(false);
    setEditingCategory(null);
  };

  if (loading) {
    return (
      <div className="admin-dashboard-loading">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-dashboard">
      {/* Header */}
      <header className="admin-header">
        <div className="admin-header-content">
          <div className="admin-header-left">
            <h1 className="admin-title">
              <span className="logo-icon">🕌</span>
              Islamic Store Admin
            </h1>
            <span className="welcome-text">Welcome back, {user?.name}</span>
          </div>
          <div className="admin-header-right">
            <Link to="/" className="view-store-btn">
              <span className="btn-icon">🏪</span>
              View Store
            </Link>
            <button onClick={handleLogout} className="logout-btn">
              <span className="btn-icon">🚪</span>
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="admin-main">
        {/* Stats Overview */}
        <section className="stats-section">
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon">📦</div>
              <div className="stat-content">
                <h3>{stats.totalProducts}</h3>
                <p>Total Products</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">📂</div>
              <div className="stat-content">
                <h3>{stats.totalCategories}</h3>
                <p>Categories</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">📋</div>
              <div className="stat-content">
                <h3>{stats.totalOrders}</h3>
                <p>Total Stock</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">💰</div>
              <div className="stat-content">
                <h3>${stats.totalRevenue.toFixed(2)}</h3>
                <p>Total Value</p>
              </div>
            </div>
          </div>
        </section>

        {/* Tab Navigation */}
        <section className="tab-section">
          <div className="tab-nav">
            <button 
              className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
              onClick={() => setActiveTab('overview')}
            >
              Overview
            </button>
            <button 
              className={`tab-btn ${activeTab === 'products' ? 'active' : ''}`}
              onClick={() => setActiveTab('products')}
            >
              Products
            </button>
            <button 
              className={`tab-btn ${activeTab === 'categories' ? 'active' : ''}`}
              onClick={() => setActiveTab('categories')}
            >
              Categories
            </button>
          </div>
        </section>

        {/* Tab Content */}
        <section className="tab-content">
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="overview-content">
              <div className="overview-grid">
                <div className="overview-card">
                  <h3>Recent Products</h3>
                  <div className="recent-products">
                    {products.slice(0, 5).map((product) => (
                      <div key={product.id} className="recent-product">
                        <div className="product-info">
                          <h4>{product.name}</h4>
                          <span className="product-price">${product.price}</span>
                          <span className="product-category">{product.category?.name}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <Link to="/admin/products" className="view-all-btn">
                    View All Products →
                  </Link>
                </div>
                <div className="overview-card">
                  <h3>Quick Actions</h3>
                  <div className="quick-actions">
                    <button 
                      className="action-btn primary"
                      onClick={() => setShowAddProduct(true)}
                    >
                      <span className="btn-icon">➕</span>
                      Add Product
                    </button>
                    <button 
                      className="action-btn secondary"
                      onClick={() => setShowAddCategory(true)}
                    >
                      <span className="btn-icon">➕</span>
                      Add Category
                    </button>
                    <Link to="/admin/products" className="action-btn">
                      <span className="btn-icon">📦</span>
                      Manage Products
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Products Tab */}
          {activeTab === 'products' && (
            <div className="products-content">
              <div className="content-header">
                <h2>Products Management</h2>
                <button 
                  className="add-btn"
                  onClick={() => setShowAddProduct(true)}
                >
                  <span className="btn-icon">➕</span>
                  Add Product
                </button>
              </div>
              <div className="products-table-container">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Product Name</th>
                      <th>Category</th>
                      <th>Price</th>
                      <th>Stock</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((product) => (
                      <tr key={product.id}>
                        <td>{product.id}</td>
                        <td>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">📋</div>
            <div className="stat-content">
              <h3>{stats.totalOrders}</h3>
              <p>Total Stock</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">💰</div>
            <div className="stat-content">
              <h3>${stats.totalRevenue.toFixed(2)}</h3>
              <p>Total Value</p>
            </div>
          </div>
        </div>
      </section>

      {/* Tab Navigation */}
      <section className="tab-section">
        <div className="tab-nav">
          <button 
            className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            Overview
          </button>
          <button 
            className={`tab-btn ${activeTab === 'products' ? 'active' : ''}`}
            onClick={() => setActiveTab('products')}
          >
            Products
          </button>
          <button 
            className={`tab-btn ${activeTab === 'categories' ? 'active' : ''}`}
            onClick={() => setActiveTab('categories')}
          >
            Categories
          </button>
        </div>
      </section>

      {/* Tab Content */}
      <section className="tab-content">
        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="overview-content">
            <div className="overview-grid">
              <div className="overview-card">
                <h3>Recent Products</h3>
                <div className="recent-products">
                  {products.slice(0, 5).map((product) => (
                    <div key={product.id} className="recent-product">
                      <div className="product-info">
                        <h4>{product.name}</h4>
                        <span className="product-price">${product.price}</span>
                        <span className="product-category">{product.category?.name}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <Link to="/admin/products" className="view-all-btn">
                  View All Products →
                </Link>
              </div>
              <div className="overview-card">
                <h3>Quick Actions</h3>
                <div className="quick-actions">
                  <button 
                    className="action-btn primary"
                    onClick={() => setShowAddProduct(true)}
                  >
                    <span className="btn-icon">➕</span>
                    Add Product
                  </button>
                  <button 
                    className="action-btn secondary"
                    onClick={() => setShowAddCategory(true)}
                  >
                    <span className="btn-icon">➕</span>
                    Add Category
                  </button>
                  <Link to="/admin/products" className="action-btn">
                    <span className="btn-icon">📦</span>
                    Manage Products
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Products Tab */}
        {activeTab === 'products' && (
          <div className="products-content">
            <div className="content-header">
              <h2>Products Management</h2>
              <button 
                className="add-btn"
                onClick={() => setShowAddProduct(true)}
              >
                <span className="btn-icon">➕</span>
                Add Product
              </button>
            </div>
            <div className="products-table-container">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Product Name</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <tr key={product.id}>
                      <td>{product.id}</td>
                      <td>
                        <div className="product-name">
                          <strong>{product.name}</strong>
                          <br />
                          <small>{product.description}</small>
                        </div>
                      </td>
                      <td>
                        <span className="category-badge">
                          {product.category?.name || 'N/A'}
                        </span>
                      </td>
                      <td className="price-cell">${product.price}</td>
                      <td>
                        <span className={`stock-badge ${product.stock > 10 ? 'in-stock' : 'low-stock'}`}>
                          {product.stock || 0}
                        </span>
                      </td>
                      <td>
                        <div className="action-buttons">
                          <button 
                            className="action-btn edit"
                            onClick={() => openEditProduct(product)}
                          >
                            <span className="btn-icon">✏️</span>
                          </button>
                          <button 
                            className="action-btn delete"
                            onClick={() => handleDeleteProduct(product.id)}
                          >
                            <span className="btn-icon">🗑️</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Categories Tab */}
        {activeTab === 'categories' && (
          <div className="categories-content">
            <div className="content-header">
              <h2>Categories Management</h2>
              <button 
                className="add-btn"
                onClick={() => setShowAddCategory(true)}
              >
                <span className="btn-icon">➕</span>
                Add Category
              </button>
            </div>
            <div className="categories-grid">
              {categories.map((category) => (
                <div key={category.id} className="category-card">
                  <div className="category-header">
                    <h3>{category.name}</h3>
                    <div className="category-stats">
                      <span className="product-count">
                        {products.filter(p => p.category_id === category.id).length} products
                      </span>
                    </div>
                  </div>
                  <div className="category-actions">
                    <button 
                      className="action-btn edit"
                      onClick={() => openEditCategory(category)}
                    >
                      <span className="btn-icon">✏️</span>
                    </button>
                    <button 
                      className="action-btn delete"
                      onClick={() => handleDeleteCategory(category.id)}
                    >
                      <span className="btn-icon">🗑️</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </main>

    {/* Add Product Modal */}
    {showAddProduct && (
      <div className="modal-overlay" onClick={closeAddProduct}>
        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
          <div className="modal-header">
            <h3>Add New Product</h3>
            <button className="close-modal" onClick={closeAddProduct}>
              ×
            </button>
          </div>
          <div className="modal-body">
            <ProductForm 
              onSubmit={handleAddProduct}
              onCancel={closeAddProduct}
              categories={categories}
              submitText="Add Product"
            />
          </div>
        </div>
      </div>
    )}

    {/* Edit Product Modal */}
    {showEditProduct && (
      <div className="modal-overlay" onClick={closeEditProduct}>
        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
          <div className="modal-header">
            <h3>Edit Product</h3>
            <button className="close-modal" onClick={closeEditProduct}>
              ×
            </button>
          </div>
          <div className="modal-body">
            <ProductForm 
              onSubmit={handleEditProduct}
              onCancel={closeEditProduct}
              categories={categories}
              submitText="Update Product"
              initialData={editingProduct}
            />
          </div>
        </div>
      </div>
    )}

    {/* Add Category Modal */}
    {showAddCategory && (
      <div className="modal-overlay" onClick={closeAddCategory}>
        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
          <div className="modal-header">
            <h3>Add New Category</h3>
            <button className="close-modal" onClick={closeAddCategory}>
              ×
            </button>
          </div>
          <div className="modal-body">
            <CategoryForm 
              onSubmit={handleAddCategory}
              onCancel={closeAddCategory}
              submitText="Add Category"
            />
          </div>
        </div>
      </div>
    )}

    {/* Edit Category Modal */}
    {showEditCategory && (
      <div className="modal-overlay" onClick={closeEditCategory}>
        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
          <div className="modal-header">
            <h3>Edit Category</h3>
            <button className="close-modal" onClick={closeEditCategory}>
              ×
            </button>
          </div>
          <div className="modal-body">
            <CategoryForm 
              onSubmit={handleEditCategory}
              onCancel={closeEditCategory}
              submitText="Update Category"
              initialData={editingCategory}
            />
          </div>
        </div>
      </div>
    )}
  </div>
);

// Product Form Component
const ProductForm = ({ onSubmit, onCancel, categories, submitText, initialData = {} }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    stock: '',
    category_id: '',
    ...initialData
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form className="admin-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label>Product Name</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter product name"
          required
        />
      </div>
      <div className="form-group">
        <label>Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Enter product description"
          rows="3"
          required
        />
      </div>
      <div className="form-group">
        <label>Price</label>
        <input
          type="number"
          name="price"
          value={formData.price}
          onChange={handleChange}
          placeholder="0.00"
          step="0.01"
          required
        />
      </div>
      <div className="form-group">
        <label>Stock</label>
        <input
          type="number"
          name="stock"
          value={formData.stock}
          onChange={handleChange}
          placeholder="0"
          required
        />
      </div>
      <div className="form-group">
        <label>Category</label>
        <select
          name="category_id"
          value={formData.category_id}
          onChange={handleChange}
          required
        >
          <option value="">Select Category</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      </div>
      <div className="form-actions">
        <button type="button" className="btn secondary" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn primary">
          {submitText}
        </button>
      </div>
    </form>
  );
};

// Category Form Component
const CategoryForm = ({ onSubmit, onCancel, submitText, initialData = {} }) => {
  const [formData, setFormData] = useState({
    name: '',
    ...initialData
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form className="admin-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label>Category Name</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter category name"
          required
        />
      </div>
      <div className="form-actions">
        <button type="button" className="btn secondary" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn primary">
          {submitText}
        </button>
      </div>
    </form>
  );
};

export default AdminDashboard;