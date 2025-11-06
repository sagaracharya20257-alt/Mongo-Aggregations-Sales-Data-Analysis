const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
app.use(express.json());

// Connect to MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/salesAnalysis', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

const db = mongoose.connection;
db.on('error', console.error.bind(console, 'Connection error:'));
db.once('open', () => {
  console.log('Connected to MongoDB');
});

// Import routes
const salesRoutes = require('./routes/salesRoutes');
const customerRoutes = require('./routes/customerRoutes');
const ecommerceRoutes = require('./routes/ecommerceRoutes');
const libraryRoutes = require('./routes/libraryRoutes');
const movieRoutes = require('./routes/movieRoutes');

// Use routes
app.use('/api/sales', salesRoutes);
app.use('/api/customers', customerRoutes);
app.use('/api/ecommerce', ecommerceRoutes);
app.use('/api/library', libraryRoutes);
app.use('/api/movies', movieRoutes);

// Root route
app.get('/', (req, res) => {
  res.json({
    message: 'MongoDB Aggregation Analysis API',
    endpoints: {
      sales: '/api/sales',
      customers: '/api/customers',
      ecommerce: '/api/ecommerce',
      library: '/api/library',
      movies: '/api/movies'
    }
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;
