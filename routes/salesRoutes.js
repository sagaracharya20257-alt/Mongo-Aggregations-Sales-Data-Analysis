const express = require('express');
const router = express.Router();
const { Sales } = require('../models');

// Sample data insertion route
router.post('/seed', async (req, res) => {
  try {
    await Sales.deleteMany({});
    
    const salesData = [
      { saleId: 1, product: "Laptop", category: "Electronics", amount: 800, date: "2024-01-10", region: "North" },
      { saleId: 2, product: "Mobile", category: "Electronics", amount: 500, date: "2024-02-15", region: "South" },
      { saleId: 3, product: "Shoes", category: "Fashion", amount: 200, date: "2024-01-20", region: "North" },
      { saleId: 4, product: "TV", category: "Electronics", amount: 1000, date: "2024-03-05", region: "West" },
      { saleId: 5, product: "T-shirt", category: "Fashion", amount: 50, date: "2024-02-25", region: "East" },
      { saleId: 6, product: "Headphones", category: "Electronics", amount: 150, date: "2024-04-01", region: "South" },
      { saleId: 7, product: "Watch", category: "Fashion", amount: 300, date: "2024-03-15", region: "North" },
      { saleId: 8, product: "Laptop", category: "Electronics", amount: 850, date: "2024-02-12", region: "West" },
      { saleId: 9, product: "Shoes", category: "Fashion", amount: 250, date: "2024-04-18", region: "South" }
    ];

    await Sales.insertMany(salesData);
    res.json({ message: 'Sales data inserted successfully', count: salesData.length });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 1. Calculate the total sales amount for each product category
router.get('/category-totals', async (req, res) => {
  try {
    const result = await Sales.aggregate([
      {
        $group: {
          _id: "$category",
          totalSales: { $sum: "$amount" }
        }
      },
      { $sort: { totalSales: -1 } }
    ]);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 2. Determine the month-wise total sales amount
router.get('/monthly-sales', async (req, res) => {
  try {
    const result = await Sales.aggregate([
      {
        $addFields: {
          month: { $substr: ["$date", 5, 2] },
          year: { $substr: ["$date", 0, 4] }
        }
      },
      {
        $group: {
          _id: { month: "$month", year: "$year" },
          totalSales: { $sum: "$amount" }
        }
      },
      { $sort: { "_id.year": 1, "_id.month": 1 } }
    ]);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 3. Identify the highest-selling product (by revenue)
router.get('/highest-selling-product', async (req, res) => {
  try {
    const result = await Sales.aggregate([
      {
        $group: {
          _id: "$product",
          totalRevenue: { $sum: "$amount" }
        }
      },
      { $sort: { totalRevenue: -1 } },
      { $limit: 1 }
    ]);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 4. Find the average sale amount across all transactions
router.get('/average-sale', async (req, res) => {
  try {
    const result = await Sales.aggregate([
      {
        $group: {
          _id: null,
          averageSale: { $avg: "$amount" },
          totalTransactions: { $sum: 1 }
        }
      }
    ]);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 5. Count the number of sales made in each month
router.get('/monthly-count', async (req, res) => {
  try {
    const result = await Sales.aggregate([
      {
        $addFields: {
          month: { $substr: ["$date", 5, 2] },
          year: { $substr: ["$date", 0, 4] }
        }
      },
      {
        $group: {
          _id: { month: "$month", year: "$year" },
          salesCount: { $sum: 1 }
        }
      },
      { $sort: { "_id.year": 1, "_id.month": 1 } }
    ]);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 6. Determine the total sales per region
router.get('/region-totals', async (req, res) => {
  try {
    const result = await Sales.aggregate([
      {
        $group: {
          _id: "$region",
          totalSales: { $sum: "$amount" }
        }
      },
      { $sort: { totalSales: -1 } }
    ]);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 7. Identify the top 3 highest revenue-generating products
router.get('/top-products', async (req, res) => {
  try {
    const result = await Sales.aggregate([
      {
        $group: {
          _id: "$product",
          totalRevenue: { $sum: "$amount" }
        }
      },
      { $sort: { totalRevenue: -1 } },
      { $limit: 3 }
    ]);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 8. Find the total number of sales transactions per category
router.get('/category-transactions', async (req, res) => {
  try {
    const result = await Sales.aggregate([
      {
        $group: {
          _id: "$category",
          transactionCount: { $sum: 1 }
        }
      },
      { $sort: { transactionCount: -1 } }
    ]);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 9. Determine the average sales amount for each region
router.get('/region-averages', async (req, res) => {
  try {
    const result = await Sales.aggregate([
      {
        $group: {
          _id: "$region",
          averageSales: { $avg: "$amount" },
          totalSales: { $sum: "$amount" },
          transactionCount: { $sum: 1 }
        }
      },
      { $sort: { averageSales: -1 } }
    ]);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 10. Find the total sales for Electronics and Fashion categories separately
router.get('/electronics-fashion-sales', async (req, res) => {
  try {
    const result = await Sales.aggregate([
      {
        $match: {
          category: { $in: ["Electronics", "Fashion"] }
        }
      },
      {
        $group: {
          _id: "$category",
          totalSales: { $sum: "$amount" },
          transactionCount: { $sum: 1 }
        }
      },
      { $sort: { totalSales: -1 } }
    ]);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
