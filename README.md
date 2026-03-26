
# 🚀 RESTful API with Node.js Application

<div align="center">

![Node.js](https://img.shields.io/badge/Node.js-v16%2B-green)
![Express.js](https://img.shields.io/badge/Express.js-Latest-blue)
![MongoDB](https://img.shields.io/badge/MongoDB-NoSQL-brightgreen)
![License](https://img.shields.io/badge/License-MIT-yellow)
![Status](https://img.shields.io/badge/Status-Active-success)

A production-ready RESTful API built with **Node.js**, **Express.js**, and **MongoDB** featuring complete CRUD operations, JWT authentication, file uploads, and comprehensive error handling.

[Features](#-features) • [Tech Stack](#-tech-stack) • [Installation](#-installation) • [API Endpoints](#-api-endpoints) • [Usage](#-usage)

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Installation & Setup](#-installation--setup)
- [Configuration](#-configuration)
- [API Endpoints](#-api-endpoints)
- [Authentication](#-authentication)
- [Error Handling](#-error-handling)
- [Development](#-development)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🎯 Overview

This is a **scalable and modular RESTful API** designed to demonstrate industry best practices in backend development. The API supports complete product and order management with user authentication, file uploads, and comprehensive logging.

Perfect for:
- ✅ Learning Node.js backend development
- ✅ Building microservices
- ✅ Understanding REST architecture
- ✅ Implementing authentication & authorization
- ✅ Database management with MongoDB

---

## ✨ Features

### Core Features
- 🔐 **JWT Authentication** - Secure user authentication with tokens
- 📦 **Product Management** - Full CRUD operations for products
- 📋 **Order Management** - Complete order lifecycle management
- 👤 **User Management** - User registration and profile management
- 📁 **File Uploads** - Handle product images and documents
- 🔄 **CORS Support** - Cross-origin resource sharing enabled
- 📊 **MongoDB Integration** - NoSQL database for flexible data storage

### Technical Features
- 📝 **Request Logging** - Morgan middleware for HTTP request logging
- ⚙️ **Middleware Pipeline** - Clean separation of concerns
- 🛡️ **Error Handling** - Comprehensive error handling with custom error objects
- 🎯 **RESTful Design** - Proper HTTP methods and status codes
- 📱 **JSON API** - Consistent JSON request/response format
- 🔌 **Modular Architecture** - Organized route handlers and models

---

## 🛠️ Tech Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| **Runtime** | Node.js | v14+ |
| **Framework** | Express.js | Latest |
| **Database** | MongoDB | 4.0+ |
| **Authentication** | JWT (jsonwebtoken) | Latest |
| **File Handling** | Multer | Latest |
| **Logging** | Morgan | Latest |
| **Password Hashing** | Bcrypt | Latest |

---

## 📁 Project Structure

```
RESTful_API-With-Node.js-Application/
├── api/
│   ├── routes/
│   │   ├── products.js       # Product endpoints
│   │   ├── orders.js         # Order endpoints
│   │   └── user.js           # User endpoints
│   └── models/
│       ├── product.js        # Product schema
│       ├── order.js          # Order schema
│       └── user.js           # User schema
├── uploads/                  # Storage for uploaded files
├── app.js                    # Express app configuration
├── server.js                 # Server entry point
├── package.json              # Dependencies
└── README.md                 # This file
```

---

## 🚀 Installation & Setup

### Prerequisites
- **Node.js** (v14 or higher)
- **MongoDB** (local or Atlas cluster)
- **npm** or **yarn**

### Step 1: Clone the Repository
```bash
git clone https://github.com/SabihaMishu/RESTful_API-With-Node.js-Application.git
cd RESTful_API-With-Node.js-Application
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Configure Environment Variables
Create a `.env` file in the root directory:
```env
PORT=8000
MONGODB_URI=mongodb://127.0.0.1:27017/rest-api
JWT_SECRET=your_secret_key_here
NODE_ENV=development
```

### Step 4: Start MongoDB
```bash
# If using local MongoDB
mongod

# Or use MongoDB Atlas (update MONGODB_URI in .env)
```

### Step 5: Run the Server
```bash
npm start
# Server runs on http://localhost:8000
```

---

## ⚙️ Configuration

### MongoDB Connection
The API connects to MongoDB using Mongoose. Update the connection string in `app.js`:
```javascript
mongoose.connect("mongodb://127.0.0.1:27017/rest-api");
```

### JWT Secret Key
Set a secure JWT secret in your environment or directly in `app.js`:
```javascript
process.env.JWT_KEY = "your_secure_secret_key";
```

### CORS Configuration
Cross-Origin requests are configured in `app.js`:
```javascript
res.header("Access-Control-Allow-Origin", "*");
```

---

## 🔌 API Endpoints

### User Endpoints
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/user/register` | Register new user | ❌ |
| POST | `/user/login` | User login | ❌ |
| GET | `/user/profile` | Get user profile | ✅ |
| PUT | `/user/profile` | Update user profile | ✅ |
| DELETE | `/user/:id` | Delete user account | ✅ |

### Product Endpoints
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/products` | Get all products | ❌ |
| GET | `/products/:id` | Get product by ID | ❌ |
| POST | `/products` | Create new product | ✅ |
| PUT | `/products/:id` | Update product | ✅ |
| DELETE | `/products/:id` | Delete product | ✅ |
| POST | `/products/upload` | Upload product image | ✅ |

### Order Endpoints
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/orders` | Get all orders | ✅ |
| GET | `/orders/:id` | Get order by ID | ✅ |
| POST | `/orders` | Create new order | ✅ |
| PUT | `/orders/:id` | Update order | ✅ |
| DELETE | `/orders/:id` | Cancel order | ✅ |

---

## 🔐 Authentication

### JWT Implementation
This API uses JSON Web Tokens (JWT) for authentication. Include the token in request headers:

```bash
Authorization: Bearer <your_jwt_token>
```

### Example Login Flow
```bash
# 1. Register user
curl -X POST http://localhost:8000/user/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "secure_password"
  }'

# 2. Login
curl -X POST http://localhost:8000/user/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "secure_password"
  }'

# 3. Use returned token in subsequent requests
curl -X GET http://localhost:8000/user/profile \
  -H "Authorization: Bearer <token>"
```

---

## ⚠️ Error Handling

The API implements comprehensive error handling with standardized error responses:

### Error Response Format
```json
{
  "error": {
    "message": "Descriptive error message",
    "status": 400
  }
}
```

### Common Status Codes
| Code | Meaning |
|------|---------|
| 200 | ✅ Success |
| 201 | ✅ Created |
| 400 | ❌ Bad Request |
| 401 | ❌ Unauthorized |
| 404 | ❌ Not Found |
| 500 | ❌ Server Error |

### Error Middleware
The error handler middleware catches all exceptions:
```javascript
app.use((error, req, res, next) => {
  res.status(error.status || 500).json({
    error: {
      message: error.message
    }
  });
});
```

---

## 🔨 Development

### Available Scripts
```bash
# Start server
npm start

# Start with nodemon (auto-reload)
npm run dev

# Run tests
npm test

# Lint code
npm run lint
```

### Debugging
Enable Morgan logging to see HTTP requests:
```javascript
app.use(morgan("dev"));
```

### Adding New Routes
1. Create a new file in `api/routes/`
2. Define route handlers
3. Export the router
4. Import and use in `app.js`:
```javascript
const newRoutes = require("./api/routes/new");
app.use("/new", newRoutes);
```

---

## 📚 Best Practices Used

- ✅ **Modular Structure** - Separation of concerns with organized folders
- ✅ **Error Handling** - Comprehensive error handling and logging
- ✅ **CORS Security** - Configured CORS headers
- ✅ **JWT Security** - Token-based authentication
- ✅ **HTTP Methods** - Proper use of GET, POST, PUT, DELETE
- ✅ **Status Codes** - Correct HTTP status codes for responses
- ✅ **Middleware Pipeline** - Clean middleware organization

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the **MIT License** - see the LICENSE file for details.

---

## 📞 Support

For issues, questions, or suggestions:
- 📧 Open an [Issue](https://github.com/SabihaMishu/RESTful_API-With-Node.js-Application/issues)
- 💬 Create a [Discussion](https://github.com/SabihaMishu/RESTful_API-With-Node.js-Application/discussions)

---

<div align="center">

**Built with ❤️ by [SabihaMishu](https://github.com/SabihaMishu)**

⭐ If you found this helpful, please consider giving it a star!

</div>
