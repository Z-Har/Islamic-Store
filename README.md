# 🕌 Islamic Store E-Commerce Platform

A modern, full-stack e-commerce platform for Islamic products built with React.js frontend and Laravel backend.

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Installation](#-installation)
- [Configuration](#-configuration)
- [Usage](#-usage)
- [API Documentation](#-api-documentation)
- [Database Schema](#-database-schema)
- [Security](#-security)
- [Contributing](#-contributing)
- [License](#-license)

## ✨ Features

### 🛍️ Customer Features
- **Product Catalog**: Browse Islamic products with categories
- **Shopping Cart**: Add/remove items with quantity management
- **Guest Checkout**: Place orders without registration
- **Order Tracking**: View order status and history
- **Responsive Design**: Mobile-friendly interface

### 🛡️ Admin Features
- **Dashboard**: Comprehensive admin dashboard
- **Product Management**: CRUD operations for products
- **Category Management**: Organize products by categories
- **Order Management**: View, accept, decline, and complete orders
- **Customer Tracking**: Monitor order patterns and suspicious activity
- **Real-time Updates**: Instant UI refresh on all operations

### 🔧 Technical Features
- **Authentication**: Laravel Sanctum token-based auth
- **Client Tracking**: IP address and order pattern monitoring
- **Anti-Spam**: Automated suspicious order detection
- **Database Integration**: Full MySQL/Laravel integration
- **API Security**: Protected admin endpoints
- **Error Handling**: Comprehensive error management

## 🛠️ Tech Stack

### Frontend
- **React.js** 18+ - UI framework
- **React Router** - Navigation
- **CSS3** - Styling
- **Context API** - State management
- **Fetch API** - HTTP requests

### Backend
- **Laravel** 10+ - PHP framework
- **MySQL** - Database
- **Laravel Sanctum** - Authentication
- **Eloquent ORM** - Database operations
- **API Resources** - Data transformation

### Development Tools
- **Vite** - Frontend build tool
- **Composer** - PHP dependency manager
- **Artisan** - Laravel CLI tool
- **MySQL** - Database server

## 🚀 Installation

### Prerequisites
- PHP 8.1+
- Node.js 16+
- MySQL 8.0+
- Composer
- npm/yarn

### Backend Setup

1. **Clone Repository**
```bash
git clone <repository-url>
cd islamic-project/backend
```

2. **Install Dependencies**
```bash
composer install
```

3. **Environment Configuration**
```bash
cp .env.example .env
php artisan key:generate
```

4. **Database Setup**
```bash
# Edit .env file with your database credentials
DB_DATABASE=laravel
DB_USERNAME=root
DB_PASSWORD=

# Run migrations
php artisan migrate
```

5. **Start Backend Server**
```bash
php artisan serve
# Backend runs on http://127.0.0.1:8001
```

### Frontend Setup

1. **Navigate to Frontend**
```bash
cd ../frontend
```

2. **Install Dependencies**
```bash
npm install
```

3. **Start Development Server**
```bash
npm run dev
# Frontend runs on http://localhost:5173
```

## ⚙️ Configuration

### Environment Variables (.env)

```env
# Database
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=laravel
DB_USERNAME=root
DB_PASSWORD=

# Application
APP_NAME="Islamic Store"
APP_ENV=local
APP_KEY=base64:...
APP_DEBUG=true
APP_URL=http://127.0.0.1:8001
```

### Admin Credentials

Default admin account (create via database or registration):
- **Email**: admin@example.com
- **Password**: password

## 📖 Usage

### For Customers

1. **Browse Products**: Visit homepage to view featured products
2. **View Categories**: Navigate to categories page
3. **Add to Cart**: Click "Add to Cart" on any product
4. **Manage Cart**: Adjust quantities or remove items
5. **Checkout**: Click "Checkout" to place order
6. **Order Confirmation**: Receive order ID and confirmation

### For Admins

1. **Login**: Visit `/admin/login`
2. **Dashboard**: View overview with statistics
3. **Manage Products**: Add, edit, or delete products
4. **Manage Categories**: Organize product categories
5. **Manage Orders**: View and process customer orders
6. **Monitor Activity**: Track suspicious orders and patterns

## 🔌 API Documentation

### Public Endpoints

#### Products
```http
GET /api/products          # Get all products
GET /api/categories        # Get all categories
```

#### Orders
```http
POST /api/orders          # Create new order (guest checkout)
```

### Protected Endpoints (Admin Only)

#### Authentication
```http
POST /api/login           # Admin login
POST /api/logout          # Admin logout
```

#### Products Management
```http
POST /api/products        # Create product
PUT /api/products/{id}   # Update product
DELETE /api/products/{id} # Delete product
```

#### Categories Management
```http
POST /api/categories      # Create category
PUT /api/categories/{id}  # Update category
DELETE /api/categories/{id}# Delete category
```

#### Orders Management
```http
GET /api/orders          # Get all orders
PUT /api/orders/{id}/status # Update order status
```

### Request/Response Examples

#### Create Order
```json
POST /api/orders
{
  "customer_name": "John Doe",
  "customer_email": "john@example.com",
  "customer_phone": "123-456-7890",
  "shipping_address": "123 Main St, City, State 12345",
  "total_price": 99.99,
  "order_items": [
    {
      "product_id": 1,
      "quantity": 2,
      "price": 49.99
    }
  ]
}
```

#### Response
```json
{
  "message": "Order placed successfully",
  "order_id": 123,
  "risk_score": 10
}
```

## 🗄️ Database Schema

### Users Table
- `id` - Primary key
- `name` - User name
- `email` - User email (unique)
- `password` - Hashed password
- `created_at`, `updated_at` - Timestamps

### Products Table
- `id` - Primary key
- `name` - Product name
- `description` - Product description
- `price` - Product price
- `stock` - Available quantity
- `category_id` - Foreign key to categories
- `image` - Product image URL
- `created_at`, `updated_at` - Timestamps

### Categories Table
- `id` - Primary key
- `name` - Category name
- `created_at`, `updated_at` - Timestamps

### Orders Table
- `id` - Primary key
- `customer_name` - Customer name
- `phone` - Customer phone
- `address` - Shipping address
- `total_price` - Order total
- `status` - Order status (pending, accepted, declined, completed)
- `created_at`, `updated_at` - Timestamps

### Order Items Table
- `id` - Primary key
- `order_id` - Foreign key to orders
- `product_id` - Foreign key to products
- `quantity` - Item quantity
- `price` - Item price
- `created_at`, `updated_at` - Timestamps

### Personal Access Tokens Table (Sanctum)
- `id` - Primary key
- `tokenable_type` - Model type
- `tokenable_id` - Model ID
- `name` - Token name
- `token` - Hashed token
- `abilities` - Token abilities
- `expires_at` - Token expiration
- `created_at`, `updated_at` - Timestamps

## 🔐 Security

### Authentication
- **Laravel Sanctum**: Token-based authentication
- **API Tokens**: Secure token generation and validation
- **Role-based Access**: Admin vs public user permissions

### Data Protection
- **Password Hashing**: Bcrypt encryption
- **Token Hashing**: Secure token storage
- **Input Validation**: Request validation on all endpoints
- **SQL Injection Prevention**: Eloquent ORM protection

### Anti-Spam Features
- **Order Frequency Monitoring**: Detect high-frequency orders
- **Pattern Analysis**: Identify suspicious ordering patterns
- **Risk Scoring**: Automated risk assessment
- **IP Tracking**: Monitor order sources

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Follow PSR-12 coding standards
- Write comprehensive tests
- Update documentation
- Use meaningful commit messages

## 📝 TODO

### Phase 1 Enhancements
- [ ] Customer registration system
- [ ] Order history for customers
- [ ] Email notifications
- [ ] Payment gateway integration
- [ ] Product search functionality

### Phase 2 Features
- [ ] Advanced customer tracking
- [ ] Inventory management
- [ ] Discount/coupon system
- [ ] Product reviews and ratings
- [ ] Multi-language support

### Phase 3 Advanced
- [ ] Analytics dashboard
- [ ] Export functionality
- [ ] API rate limiting
- [ ] Caching optimization
- [ ] Mobile app development

## 📞 Support

For support and questions:
- **Email**: support@islamicstore.com
- **Documentation**: Check this README and API docs
- **Issues**: Create GitHub issue for bugs

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

**🕌 Islamic Store** - Your trusted source for authentic Islamic products
