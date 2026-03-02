import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AdminLoginNew from "./pages/AdminLoginNew";
import AdminDashboardFixed from "./pages/AdminDashboardFixed";
import HomePage from "./pages/HomePage";
import ProductsPage from "./pages/ProductsPage";
import CategoriesPage from "./pages/CategoriesPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import api, { setAuthToken } from "./api";
import { CartProvider } from "./context/CartContext.jsx";

function App() {
  const [user, setUser] = useState(null);

  const handleLogout = () => {
    console.log('Logging out...');
    localStorage.removeItem("token");
    setAuthToken(null);
    setUser(null);
  };

  const handleLogin = (userData) => {
    console.log('handleLogin called with:', userData);
    console.log('Setting user state to:', userData);
    setUser(userData);
  };

  // Auto-login if token exists
  useEffect(() => {
    const token = localStorage.getItem("token");
    console.log('Checking for existing token:', token);
    if (token) {
      console.log('Token found, setting auth token and fetching user...');
      setAuthToken(token);
      api.get("/user")
        .then((res) => {
          console.log('User data fetched:', res.data);
          setUser(res.data);
        })
        .catch((err) => {
          console.error('Auto-login failed:', err);
          handleLogout();
        });
    }
  }, []);

  return (
    <CartProvider>
      <Router>
        <div className="App">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/categories" element={<CategoriesPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            
            {/* Admin Routes */}
            <Route 
              path="/admin/login" 
              element={<AdminLoginNew onLogin={handleLogin} />} 
            />
            <Route 
              path="/admin/dashboard" 
              element={user ? <AdminDashboardFixed user={user} onLogout={handleLogout} /> : <AdminLoginNew onLogin={handleLogin} />}
            />
          </Routes>
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;