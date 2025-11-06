const express = require('express');
const router = express.Router();
const { EcommerceOrder } = require('../models');

// Seed data
router.post('/seed', async (req, res) => {
  try {
    await EcommerceOrder.deleteMany({});

    const ordersData = [
      { username: "alice", productName: "iPhone 14", category: "Electronics", quantity: 2, totalPrice: 2000, orderDate: new Date("2024-11-12T10:30:00Z"), status: "Delivered" },
      { username: "bob", productName: "T-shirt", category: "Clothing", quantity: 5, totalPrice: 100, orderDate: new Date("2024-11-15T13:45:00Z"), status: "Delivered" },
      { username: "charlie", productName: "iPhone 14", category: "Electronics", quantity: 1, totalPrice: 1000, orderDate: new Date("2024-12-01T09:00:00Z"), status: "Cancelled" },
      { username: "daisy", productName: "T-shirt", category: "Clothing", quantity: 2, totalPrice: 40, orderDate: new Date("2024-12-10T14:00:00Z"), status: "Pending" },
      { username: "edward", productName: "Coffee Maker", category: "Home Appliances", quantity: 1, totalPrice: 150, orderDate: new Date("2025-01-05T16:30:00Z"), status: "Shipped" },
      { username: "fatima", productName: "Blender", category: "Home Appliances", quantity: 1, totalPrice: 120, orderDate: new Date("2025-01-15T12:10:00Z"), status: "Delivered" },
      { username: "george", productName: "iPhone 14", category: "Electronics", quantity: 1, totalPrice: 1000, orderDate: new Date("2025-02-01T10:00:00Z"), status: "Delivered" },
      { username: "harry", productName: "Shoes", category: "Clothing", quantity: 3, totalPrice: 210, orderDate: new Date("2025-02-10T17:20:00Z"), status: "Delivered" },
      { username: "isla", productName: "T-shirt", category: "Clothing", quantity: 4, totalPrice: 80, orderDate: new Date("2025-03-01T09:30:00Z"), status: "Shipped" },
      { username: "jake", productName: "AirPods", category: "Electronics", quantity: 2, totalPrice: 300, orderDate: new Date("2025-03-12T14:45:00Z"), status: "Delivered" },
      { username: "keira", productName: "Microwave", category: "Home Appliances", quantity: 1, totalPrice: 220, orderDate: new Date("2025-03-25T11:00:00Z"), status: "Delivered" },
      { username: "liam", productName: "AirPods", category: "Electronics", quantity: 1, totalPrice: 150, orderDate: new Date("2025-04-01T08:15:00Z"), status: "Cancelled" },
      { username: "mona", productName: "Shoes", category: "Clothing", quantity: 2, totalPrice: 140, orderDate: new Date("2025-04-10T15:25:00Z"), status: "Delivered" },
      { username: "nathan", productName: "iPhone 14", category: "Electronics", quantity: 1, totalPrice: 1000, orderDate: new Date("2025-04-20T18:10:00Z"), status: "Delivered" },
      { username: "olivia", productName: "T-shirt", category: "Clothing", quantity: 3, totalPrice: 60, orderDate: new Date("2025-04-28T20:45:00Z"), status: "Delivered" }
    ];

    await EcommerceOrder.insertMany(ordersData);
    res.json({ message: 'E-commerce data inserted successfully', count: ordersData.length });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 1. Top 3 best-selling products by quantity sold
router.get('/top-products-by-quantity', async (req, res) => {
  try {
    const result = await EcommerceOrder.aggregate([
      {
        $group: {
          _id: "$productName",
          totalQuantity: { $sum: "$quantity" },
          totalRevenue: { $sum: "$totalPrice" },
          orderCount: { $sum: 1 }
        }
      },
      { $sort: { totalQuantity: -1 } },
      { $limit: 3 }
    ]);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 2. Total revenue for each product category
router.get('/category-revenue', async (req, res) => {
  try {
    const result = await EcommerceOrder.aggregate([
      {
        $group: {
          _id: "$category",
          totalRevenue: { $sum: "$totalPrice" },
          totalQuantity: { $sum: "$quantity" },
          orderCount: { $sum: 1 }
        }
      },
      { $sort: { totalRevenue: -1 } }
    ]);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 3. Average total price of all orders
router.get('/average-order-value', async (req, res) => {
  try {
    const result = await EcommerceOrder.aggregate([
      {
        $group: {
          _id: null,
          averageOrderValue: { $avg: "$totalPrice" },
          totalOrders: { $sum: 1 },
          totalRevenue: { $sum: "$totalPrice" }
        }
      }
    ]);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 4. Number of orders placed each month
router.get('/monthly-orders', async (req, res) => {
  try {
    const result = await EcommerceOrder.aggregate([
      {
        $group: {
          _id: {
            year: { $year: "$orderDate" },
            month: { $month: "$orderDate" }
          },
          orderCount: { $sum: 1 },
          totalRevenue: { $sum: "$totalPrice" }
        }
      },
      { $sort: { "_id.year": 1, "_id.month": 1 } }
    ]);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 5. Percentage of canceled orders
router.get('/cancelled-orders-percentage', async (req, res) => {
  try {
    const result = await EcommerceOrder.aggregate([
      {
        $group: {
          _id: null,
          totalOrders: { $sum: 1 },
          cancelledOrders: {
            $sum: { $cond: [{ $eq: ["$status", "Cancelled"] }, 1, 0] }
          }
        }
      },
      {
        $project: {
          totalOrders: 1,
          cancelledOrders: 1,
          cancellationRate: {
            $round: [
              { $multiply: [{ $divide: ["$cancelledOrders", "$totalOrders"] }, 100] },
              2
            ]
          }
        }
      }
    ]);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 6. Top product category by revenue
router.get('/top-category', async (req, res) => {
  try {
    const result = await EcommerceOrder.aggregate([
      {
        $group: {
          _id: "$category",
          totalRevenue: { $sum: "$totalPrice" },
          totalQuantity: { $sum: "$quantity" },
          orderCount: { $sum: 1 }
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

// 7. Most frequently ordered product
router.get('/most-frequent-product', async (req, res) => {
  try {
    const result = await EcommerceOrder.aggregate([
      {
        $group: {
          _id: "$productName",
          orderCount: { $sum: 1 },
          totalQuantity: { $sum: "$quantity" },
          totalRevenue: { $sum: "$totalPrice" }
        }
      },
      { $sort: { orderCount: -1 } },
      { $limit: 1 }
    ]);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 8. Monthly revenue trend
router.get('/monthly-revenue-trend', async (req, res) => {
  try {
    const result = await EcommerceOrder.aggregate([
      {
        $group: {
          _id: {
            year: { $year: "$orderDate" },
            month: { $month: "$orderDate" }
          },
          totalRevenue: { $sum: "$totalPrice" },
          orderCount: { $sum: 1 },
          averageOrderValue: { $avg: "$totalPrice" }
        }
      },
      { $sort: { "_id.year": 1, "_id.month": 1 } },
      {
        $project: {
          year: "$_id.year",
          month: "$_id.month",
          totalRevenue: 1,
          orderCount: 1,
          averageOrderValue: { $round: ["$averageOrderValue", 2] }
        }
      }
    ]);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 9. Count of orders by status
router.get('/orders-by-status', async (req, res) => {
  try {
    const result = await EcommerceOrder.aggregate([
      {
        $group: {
          _id: "$status",
          orderCount: { $sum: 1 },
          totalRevenue: { $sum: "$totalPrice" },
          totalQuantity: { $sum: "$quantity" }
        }
      },
      { $sort: { orderCount: -1 } }
    ]);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 10. Total number of orders and quantity sold
router.get('/overall-stats', async (req, res) => {
  try {
    const result = await EcommerceOrder.aggregate([
      {
        $group: {
          _id: null,
          totalOrders: { $sum: 1 },
          totalQuantitySold: { $sum: "$quantity" },
          totalRevenue: { $sum: "$totalPrice" },
          averageOrderValue: { $avg: "$totalPrice" },
          averageQuantityPerOrder: { $avg: "$quantity" }
        }
      },
      {
        $project: {
          _id: 0,
          totalOrders: 1,
          totalQuantitySold: 1,
          totalRevenue: 1,
          averageOrderValue: { $round: ["$averageOrderValue", 2] },
          averageQuantityPerOrder: { $round: ["$averageQuantityPerOrder", 2] }
        }
      }
    ]);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
