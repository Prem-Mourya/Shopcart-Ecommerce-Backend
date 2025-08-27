# ShopCart E-commerce Backend

A robust Node.js backend API for an e-commerce platform built with Express.js, designed to handle product management, user authentication, order processing, and payment integration.

## 🚀 Features

- **Product Management**: CRUD operations for products, categories, and inventory
- **User Authentication**: JWT-based authentication with role-based access control
- **Shopping Cart**: Persistent cart management for authenticated users
- **Order Processing**: Complete order lifecycle from cart to delivery
- **Payment Integration**: Stripe payment gateway integration
- **Admin Dashboard**: Admin panel for managing products, orders, and users
- **RESTful API**: Clean and intuitive REST API design
- **Database**: MongoDB with Mongoose ODM for data persistence

## 📋 Prerequisites

Before running this project, ensure you have the following installed:

- **Node.js** (v16.0.0 or higher)
- **npm** (v7.0.0 or higher)
- **MongoDB** (v4.4 or higher)
- **Git** (for version control)

## 🛠️ Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd ShopCart-E-commerce-Backend
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Configuration
Create a `.env` file in the root directory with the following variables:

```env
# Server Configuration
PORT=3000
NODE_ENV=development

# Database Configuration
MONGODB_URI=mongodb://localhost:27017/shopcart

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRE=7d

# Email Configuration (for notifications)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password

# Payment Configuration
STRIPE_SECRET_KEY=your-stripe-secret-key
STRIPE_WEBHOOK_SECRET=your-stripe-webhook-secret

# Cloud Storage (for images)
CLOUDINARY_CLOUD_NAME=your-cloudinary-name
CLOUDINARY_API_KEY=your-cloudinary-api-key
CLOUDINARY_API_SECRET=your-cloudinary-secret
```

### 4. Database Setup
```bash
# Start MongoDB service
mongod

# The application will automatically create the database and collections
```

### 5. Start the Development Server
```bash
# Using npm script
npm start

# Or using nodemon directly
npx nodemon src/index.js
```

The server will start on `http://localhost:3000`

## 📁 Project Structure

```
ShopCart-E-commerce-Backend/
├── src/
│   ├── config/
│   │   ├── database.js
│   │   └── config.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── productController.js
│   │   ├── cartController.js
│   │   ├── orderController.js
│   │   └── userController.js
│   ├── middleware/
│   │   ├── auth.js
│   │   ├── errorHandler.js
│   │   └── validation.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   ├── Category.js
│   │   ├── Cart.js
│   │   └── Order.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── productRoutes.js
│   │   ├── cartRoutes.js
│   │   ├── orderRoutes.js
│   │   └── userRoutes.js
│   ├── utils/
│   │   ├── emailService.js
│   │   └── paymentService.js
│   └── index.js
├── uploads/
├── .env
├── .gitignore
├── package.json
└── README.md
```

## 🔌 API Endpoints

### Authentication Routes
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `POST /api/auth/refresh-token` - Refresh JWT token
- `POST /api/auth/forgot-password` - Send password reset email
- `PUT /api/auth/reset-password/:token` - Reset password

### User Routes
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `GET /api/users/orders` - Get user order history

### Product Routes
- `GET /api/products` - Get all products (with pagination)
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create new product (Admin only)
- `PUT /api/products/:id` - Update product (Admin only)
- `DELETE /api/products/:id` - Delete product (Admin only)
- `GET /api/products/search` - Search products
- `GET /api/products/category/:category` - Get products by category

### Cart Routes
- `GET /api/cart` - Get user's cart
- `POST /api/cart/add` - Add item to cart
- `PUT /api/cart/update/:itemId` - Update cart item quantity
- `DELETE /api/cart/remove/:itemId` - Remove item from cart
- `DELETE /api/cart/clear` - Clear entire cart

### Order Routes
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get user's orders
- `GET /api/orders/:id` - Get specific order
- `PUT /api/orders/:id/status` - Update order status (Admin only)
- `POST /api/orders/:id/cancel` - Cancel order

## 🔐 Authentication & Authorization

### JWT Token
The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

### User Roles
- **Customer**: Can browse products, manage cart, place orders
- **Admin**: Full access to manage products, orders, and users

## 🧪 Testing

### Running Tests
```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

### Test Structure
- Unit tests for controllers and services
- Integration tests for API endpoints
- Authentication and authorization tests

## 🚀 Deployment

### Production Build
```bash
# Build for production
npm run build

# Start production server
npm run start:prod
```

### Environment Variables for Production
Update the `.env` file with production values:
- Use production MongoDB URI
- Set `NODE_ENV=production`
- Use production Stripe keys
- Configure production email service

### Docker Deployment
```bash
# Build Docker image
docker build -t shopcart-backend .

# Run container
docker run -p 3000:3000 --env-file .env shopcart-backend
```

## 🛠️ Development Tools

### Code Formatting
```bash
# Format code with Prettier
npm run format

# Check code style with ESLint
npm run lint
```

### Database Seeding
```bash
# Seed database with sample data
npm run seed

# Clear all data
npm run seed:clear
```

## 📊 Monitoring & Logging

### Application Monitoring
- **Winston**: For structured logging
- **Morgan**: For HTTP request logging
- **Helmet**: For security headers

### Health Check Endpoint
- `GET /api/health` - Check API health status

## 🐛 Troubleshooting

### Common Issues

1. **Port already in use**
   ```bash
   # Kill process on port 3000
   npx kill-port 3000
   ```

2. **MongoDB connection failed**
   - Ensure MongoDB is running
   - Check connection string in `.env`
   - Verify MongoDB service status

3. **JWT token issues**
   - Ensure `JWT_SECRET` is set in `.env`
   - Check token expiration
   - Verify token format in Authorization header

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License - see the [LICENSE](LICENSE) file for details.

## 👥 Support

For support, email support@shopcart.com or join our Slack channel.

## 🔄 Changelog

### Version 1.0.0 (Current)
- Initial release
- Basic e-commerce functionality
- User authentication and authorization
- Product management
- Cart and order processing