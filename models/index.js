const mongoose = require('mongoose');

// Q1: Sales Data Schema
const salesSchema = new mongoose.Schema({
  saleId: { type: Number, required: true, unique: true },
  product: { type: String, required: true },
  category: { type: String, required: true },
  amount: { type: Number, required: true },
  date: { type: String, required: true },
  region: { type: String, required: true }
});

// Q2: Customer and Orders Schemas
const customerSchema = new mongoose.Schema({
  _id: { type: String, required: true },
  name: { type: String, required: true },
  city: { type: String, required: true }
}, { _id: false });

const orderSchema = new mongoose.Schema({
  _id: { type: Number, required: true },
  customerId: { type: String, required: true },
  amount: { type: Number, required: true },
  product: { type: String, required: true }
}, { _id: false });

// Q3: E-commerce Orders Schema
const ecommerceOrderSchema = new mongoose.Schema({
  username: { type: String, required: true },
  productName: { type: String, required: true },
  category: { type: String, required: true },
  quantity: { type: Number, required: true },
  totalPrice: { type: Number, required: true },
  orderDate: { type: Date, required: true },
  status: { type: String, required: true }
});

// Q4: Library Management Schemas
const bookSchema = new mongoose.Schema({
  _id: { type: String, required: true },
  title: { type: String, required: true },
  author: { type: String, required: true },
  genre: { type: String, required: true },
  publishedYear: { type: Number, required: true }
}, { _id: false });

const borrowerSchema = new mongoose.Schema({
  _id: { type: String, required: true },
  name: { type: String, required: true },
  email: { type: String, required: true },
  membershipDate: { type: Date, required: true }
}, { _id: false });

const loanSchema = new mongoose.Schema({
  _id: { type: String, required: true },
  bookId: { type: String, required: true },
  borrowerId: { type: String, required: true },
  loanDate: { type: Date, required: true },
  returnDate: { type: Date, default: null },
  status: { type: String, required: true }
}, { _id: false });

// Q5: Movie Booking System Schemas
const movieSchema = new mongoose.Schema({
  _id: { type: String, required: true },
  title: { type: String, required: true },
  genre: { type: String, required: true },
  releaseYear: { type: Number, required: true },
  durationMins: { type: Number, required: true }
}, { _id: false });

const userSchema = new mongoose.Schema({
  _id: { type: String, required: true },
  name: { type: String, required: true },
  email: { type: String, required: true },
  joinedAt: { type: Date, required: true }
}, { _id: false });

const bookingSchema = new mongoose.Schema({
  _id: { type: String, required: true },
  userId: { type: String, required: true },
  movieId: { type: String, required: true },
  bookingDate: { type: Date, required: true },
  seats: { type: Number, required: true },
  status: { type: String, required: true }
}, { _id: false });

module.exports = {
  Sales: mongoose.model('Sales', salesSchema),
  Customer: mongoose.model('Customer', customerSchema),
  Order: mongoose.model('Order', orderSchema),
  EcommerceOrder: mongoose.model('EcommerceOrder', ecommerceOrderSchema),
  Book: mongoose.model('Book', bookSchema),
  Borrower: mongoose.model('Borrower', borrowerSchema),
  Loan: mongoose.model('Loan', loanSchema),
  Movie: mongoose.model('Movie', movieSchema),
  User: mongoose.model('User', userSchema),
  Booking: mongoose.model('Booking', bookingSchema)
};
