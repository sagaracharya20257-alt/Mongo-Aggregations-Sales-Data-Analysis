# MongoDB Aggregation Analysis Project

This project implements comprehensive MongoDB aggregation analysis covering 5 different assignments:

## Assignments Included

1. **Q1: Sales Data Analysis** - Basic aggregation operations on sales data
2. **Q2: Customer and Order Analysis** - Relationship analysis between customers and orders
3. **Q3: E-commerce Sales Data Analysis** - Advanced analytics for e-commerce platform
4. **Q4: Library Management System** - Book borrowing and library analytics
5. **Q5: Movie Booking System API** - Complete CRUD operations with booking analytics

## Project Structure

```
sales-data-analysis/
├── server.js              # Main server file
├── package.json           # Dependencies and scripts
├── models/
│   └── index.js           # All MongoDB schemas
└── routes/
    ├── salesRoutes.js     # Q1: Sales data endpoints
    ├── customerRoutes.js  # Q2: Customer analysis endpoints
    ├── ecommerceRoutes.js # Q3: E-commerce analytics endpoints
    ├── libraryRoutes.js   # Q4: Library management endpoints
    └── movieRoutes.js     # Q5: Movie booking endpoints
```

## Installation & Setup

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Start MongoDB:**
   Make sure MongoDB is running on your system (default: mongodb://127.0.0.1:27017)

3. **Start the Server:**
   ```bash
   node server.js
   ```

   The server will start on port 3000. You should see:
   ```
   Server running on port 3000
   Connected to MongoDB
   ```

## API Endpoints

### Main Endpoint
- `GET /` - API overview with all available endpoints

### Q1: Sales Data Analysis (`/api/sales`)
- `POST /api/sales/seed` - Insert sample sales data
- `GET /api/sales/category-totals` - Total sales by category
- `GET /api/sales/monthly-sales` - Monthly sales aggregation
- `GET /api/sales/highest-selling-product` - Best performing product
- `GET /api/sales/average-order-value` - Average order calculations
- `GET /api/sales/regional-analysis` - Sales by region
- `GET /api/sales/product-performance` - Product-wise performance
- `GET /api/sales/sales-trends` - Sales trend analysis
- `GET /api/sales/customer-segments` - Customer segmentation
- `GET /api/sales/top-customers` - Highest value customers
- `GET /api/sales/quarterly-summary` - Quarterly sales summary

### Q2: Customer & Order Analysis (`/api/customers`)
- `POST /api/customers/seed` - Insert sample customer/order data
- `GET /api/customers/total-spent` - Customer spending analysis
- `GET /api/customers/order-details` - Detailed order information
- `GET /api/customers/high-value-orders` - Orders above $500
- `GET /api/customers/customer-order-count` - Orders per customer
- `GET /api/customers/average-order-value` - Average order value analysis

### Q3: E-commerce Analysis (`/api/ecommerce`)
- `POST /api/ecommerce/seed` - Insert e-commerce data
- `GET /api/ecommerce/best-selling-products` - Top products by quantity
- `GET /api/ecommerce/revenue-by-category` - Category-wise revenue
- `GET /api/ecommerce/monthly-revenue-trends` - Revenue trend analysis
- `GET /api/ecommerce/top-customers` - Highest spending customers
- `GET /api/ecommerce/order-status-distribution` - Order status breakdown
- `GET /api/ecommerce/average-order-value-by-month` - Monthly AOV trends
- `GET /api/ecommerce/product-performance` - Detailed product metrics
- `GET /api/ecommerce/customer-order-frequency` - Customer behavior analysis
- `GET /api/ecommerce/cancellation-analysis` - Order cancellation insights
- `GET /api/ecommerce/revenue-percentage-by-category` - Category revenue %

### Q4: Library Management (`/api/library`)
- `POST /api/library/seed` - Insert library system data
- `GET /api/library/books-by-borrower` - Books borrowed by each user
- `GET /api/library/top-borrowed-books` - Most popular books
- `GET /api/library/user1-history` - Specific user's loan history
- `GET /api/library/frequent-borrowers` - Users with 2+ borrowed books
- `GET /api/library/full-loan-report` - Complete loan details
- `GET /api/library/genre-wise-borrowing` - Borrowing by genre
- `GET /api/library/current-borrowed-books` - Currently borrowed books
- `GET /api/library/returned-books-per-borrower` - Return statistics
- `GET /api/library/multi-genre-borrowers` - Users borrowing multiple genres
- `GET /api/library/borrowers-summary` - Complete borrower statistics

### Q5: Movie Booking System (`/api/movies`)

#### CRUD Operations:
**Movies:**
- `GET /api/movies/movies` - Get all movies
- `GET /api/movies/movies/:id` - Get movie by ID
- `POST /api/movies/movies` - Create new movie
- `PUT /api/movies/movies/:id` - Update movie
- `DELETE /api/movies/movies/:id` - Delete movie

**Users:**
- `GET /api/movies/users` - Get all users
- `GET /api/movies/users/:id` - Get user by ID
- `POST /api/movies/users` - Create new user
- `PUT /api/movies/users/:id` - Update user
- `DELETE /api/movies/users/:id` - Delete user

**Bookings:**
- `GET /api/movies/bookings` - Get all bookings
- `GET /api/movies/bookings/:id` - Get booking by ID
- `POST /api/movies/bookings` - Create new booking
- `PUT /api/movies/bookings/:id` - Update booking
- `DELETE /api/movies/bookings/:id` - Delete booking

#### Analytics:
- `POST /api/movies/seed` - Insert sample movie booking data
- `GET /api/movies/analytics/popular-movies` - Most booked movies
- `GET /api/movies/analytics/user-booking-history` - User booking patterns
- `GET /api/movies/analytics/genre-revenue` - Revenue by movie genre
- `GET /api/movies/analytics/monthly-trends` - Monthly booking trends
- `GET /api/movies/analytics/top-spenders` - Highest spending users

## Usage Examples

1. **Seed All Data:**
   ```bash
   curl -X POST http://localhost:3000/api/sales/seed
   curl -X POST http://localhost:3000/api/customers/seed
   curl -X POST http://localhost:3000/api/ecommerce/seed
   curl -X POST http://localhost:3000/api/library/seed
   curl -X POST http://localhost:3000/api/movies/seed
   ```

2. **Test Analytics:**
   ```bash
   curl http://localhost:3000/api/sales/category-totals
   curl http://localhost:3000/api/ecommerce/best-selling-products
   curl http://localhost:3000/api/library/top-borrowed-books
   curl http://localhost:3000/api/movies/analytics/popular-movies
   ```

## Data Models

### Sales Schema
- product, category, quantity, price, date, region, customer

### Customer & Order Schemas
- Customer: name, email, age
- Order: customerId, product, quantity, price, orderDate

### E-commerce Schema
- customer, product, category, quantity, price, orderDate, status

### Library Schemas
- Book: title, author, genre, publishedYear
- Borrower: name, email, membershipDate
- Loan: bookId, borrowerId, loanDate, returnDate, status

### Movie Booking Schemas
- Movie: title, genre, director, releaseYear, duration
- User: name, email, age
- Booking: userId, movieId, bookingDate, showTime, seats, totalPrice

## Features

- **Complete MongoDB Aggregation Pipeline Usage**
- **Advanced $lookup operations for joins**
- **Complex $group and $project operations**
- **Date-based aggregations and trends**
- **Statistical calculations (averages, sums, counts)**
- **Data filtering and sorting**
- **Error handling and validation**
- **RESTful API design**
- **Comprehensive data seeding**

## Database

The project uses MongoDB with database name: `salesAnalysis`

All collections are automatically created when seeding data:
- `sales` - Sales transaction data
- `customers` - Customer information
- `orders` - Order details
- `ecommerceorders` - E-commerce orders
- `books` - Library books
- `borrowers` - Library users
- `loans` - Book loans
- `movies` - Movie information
- `users` - Movie booking users
- `bookings` - Movie bookings

This project demonstrates comprehensive MongoDB aggregation capabilities across multiple business domains with real-world data scenarios.
