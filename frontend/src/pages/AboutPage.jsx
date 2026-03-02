import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import "./HomePage.css";

const AboutPage = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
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
            setUser(null);
          }
        }
      } catch (error) {
        console.error("Auth check failed:", error);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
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
    <div className="about-page">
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
          <h1>About Islamic Store</h1>
          <p>Our mission to provide authentic Islamic products worldwide</p>
        </div>
      </section>

      {/* Our Story */}
      <section className="our-story">
        <div className="container">
          <div className="story-content">
            <div className="story-text">
              <h2>Our Story</h2>
              <p>
                Founded in 2024, Islamic Store began with a simple mission: to make authentic Islamic products 
                accessible to Muslims around the world. What started as a small collection of prayer essentials 
                has grown into a comprehensive marketplace serving thousands of customers globally.
              </p>
              <p>
                Our journey began when we noticed the difficulty many Muslims faced in finding quality Islamic 
                products that were both authentic and affordable. We set out to bridge this gap by carefully 
                curating each item in our collection, ensuring it meets the highest standards of quality and 
                religious significance.
              </p>
              <div className="story-stats">
                <div className="stat">
                  <span className="stat-number">10,000+</span>
                  <span className="stat-label">Happy Customers</span>
                </div>
                <div className="stat">
                  <span className="stat-number">500+</span>
                  <span className="stat-label">Products</span>
                </div>
                <div className="stat">
                  <span className="stat-number">25+</span>
                  <span className="stat-label">Countries</span>
                </div>
              </div>
            </div>
            <div className="story-image">
              <img src="https://picsum.photos/seed/islamic-store-story/600/400.jpg" alt="Our Story" />
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission */}
      <section className="our-mission">
        <div className="container">
          <h2>Our Mission & Values</h2>
          <div className="mission-grid">
            <div className="mission-item">
              <div className="mission-icon">🎯</div>
              <h3>Quality First</h3>
              <p>We ensure every product meets the highest standards of craftsmanship and authenticity, providing you with items that last a lifetime.</p>
            </div>
            <div className="mission-item">
              <div className="mission-icon">🤝</div>
              <h3>Trust & Integrity</h3>
              <p>We build lasting relationships with our customers through honesty, transparency, and exceptional service in every interaction.</p>
            </div>
            <div className="mission-item">
              <div className="mission-icon">🌍</div>
              <h3>Global Reach</h3>
              <p>We're committed to making Islamic products accessible to Muslims worldwide, regardless of their location or circumstances.</p>
            </div>
            <div className="mission-item">
              <div className="mission-icon">💚</div>
              <h3>Sustainability</h3>
              <p>We prioritize environmentally friendly practices and work with suppliers who share our commitment to protecting our planet.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="our-team">
        <div className="container">
          <h2>Meet Our Team</h2>
          <div className="team-grid">
            <div className="team-member">
              <div className="member-photo">
                <img src="https://picsum.photos/seed/team-member-1/300/300.jpg" alt="Team Member" />
              </div>
              <h3>Ahmed Hassan</h3>
              <p className="member-title">Founder & CEO</p>
              <p className="member-bio">With over 15 years in Islamic retail, Ahmed leads our vision with passion and expertise.</p>
            </div>
            <div className="team-member">
              <div className="member-photo">
                <img src="https://picsum.photos/seed/team-member-2/300/300.jpg" alt="Team Member" />
              </div>
              <h3>Fatima Al-Rashid</h3>
              <p className="member-title">Product Curator</p>
              <p className="member-bio">Fatima ensures every product meets our standards of authenticity and quality.</p>
            </div>
            <div className="team-member">
              <div className="member-photo">
                <img src="https://picsum.photos/seed/team-member-3/300/300.jpg" alt="Team Member" />
              </div>
              <h3>Yusuf Patel</h3>
              <p className="member-title">Customer Experience</p>
              <p className="member-bio">Yusuf leads our customer service team to ensure exceptional support for all customers.</p>
            </div>
            <div className="team-member">
              <div className="member-photo">
                <img src="https://picsum.photos/seed/team-member-4/300/300.jpg" alt="Team Member" />
              </div>
              <h3>Amina Khan</h3>
              <p className="member-title">Marketing Director</p>
              <p className="member-bio">Amina helps us reach and serve Muslim communities around the world.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials">
        <div className="container">
          <h2>What Our Customers Say</h2>
          <div className="testimonial-grid">
            <div className="testimonial">
              <div className="testimonial-content">
                <p>"Islamic Store has been my go-to for all my prayer needs. The quality is exceptional and the service is outstanding."</p>
              </div>
              <div className="testimonial-author">
                <img src="https://picsum.photos/seed/customer-1/60/60.jpg" alt="Customer" />
                <div>
                  <h4>Mohammed Ali</h4>
                  <span>London, UK</span>
                </div>
              </div>
            </div>
            <div className="testimonial">
              <div className="testimonial-content">
                <p>"I love the variety of products available. From prayer mats to Islamic books, everything I need is in one place."</p>
              </div>
              <div className="testimonial-author">
                <img src="https://picsum.photos/seed/customer-2/60/60.jpg" alt="Customer" />
                <div>
                  <h4>Sarah Johnson</h4>
                  <span>New York, USA</span>
                </div>
              </div>
            </div>
            <div className="testimonial">
              <div className="testimonial-content">
                <p>"The attention to detail and authenticity of products is remarkable. I recommend Islamic Store to all my friends and family."</p>
              </div>
              <div className="testimonial-author">
                <img src="https://picsum.photos/seed/customer-3/60/60.jpg" alt="Customer" />
                <div>
                  <h4>Omar Hassan</h4>
                  <span>Dubai, UAE</span>
                </div>
              </div>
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

export default AboutPage;
