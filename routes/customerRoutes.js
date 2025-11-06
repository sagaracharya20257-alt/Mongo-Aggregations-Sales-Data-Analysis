const express = require('express');
const router = express.Router();
const { Customer, Order } = require('../models');

// Seed data
router.post('/seed', async (req, res) => {
  try {
    await Customer.deleteMany({});
    await Order.deleteMany({});

    const customersData = [
      { "_id": "C1001", "name": "Alice", "city": "New York" },
      { "_id": "C1002", "name": "Bob", "city": "Los Angeles" },
      { "_id": "C1003", "name": "Charlie", "city": "Chicago" },
      { "_id": "C1004", "name": "David", "city": "Houston" },
      { "_id": "C1005", "name": "Eve", "city": "Seattle" }
    ];

    const ordersData = [
      { "_id": 1, "customerId": "C1001", "amount": 500, "product": "Laptop" },
      { "_id": 2, "customerId": "C1002", "amount": 1200, "product": "Phone" },
      { "_id": 3, "customerId": "C1001", "amount": 300, "product": "Headphones" },
      { "_id": 4, "customerId": "C1003", "amount": 700, "product": "Monitor" },
      { "_id": 5, "customerId": "C1004", "amount": 400, "product": "Keyboard" },
      { "_id": 6, "customerId": "C1002", "amount": 800, "product": "Tablet" },
      { "_id": 7, "customerId": "C1005", "amount": 900, "product": "Smartwatch" }
    ];

    await Customer.insertMany(customersData);
    await Order.insertMany(ordersData);

    res.json({ 
      message: 'Customer and Order data inserted successfully',
      customers: customersData.length,
      orders: ordersData.length
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 1. Find the total amount spent by each customer
router.get('/customer-totals', async (req, res) => {
  try {
    const result = await Order.aggregate([
      {
        $group: {
          _id: "$customerId",
          totalAmount: { $sum: "$amount" },
          orderCount: { $sum: 1 }
        }
      },
      {
        $lookup: {
          from: "customers",
          localField: "_id",
          foreignField: "_id",
          as: "customerInfo"
        }
      },
      {
        $unwind: "$customerInfo"
      },
      {
        $project: {
          customerId: "$_id",
          customerName: "$customerInfo.name",
          city: "$customerInfo.city",
          totalAmount: 1,
          orderCount: 1
        }
      },
      { $sort: { totalAmount: -1 } }
    ]);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 2. Retrieve order details along with corresponding customer information
router.get('/orders-with-customers', async (req, res) => {
  try {
    const result = await Order.aggregate([
      {
        $lookup: {
          from: "customers",
          localField: "customerId",
          foreignField: "_id",
          as: "customer"
        }
      },
      {
        $unwind: "$customer"
      },
      {
        $project: {
          orderId: "$_id",
          product: 1,
          amount: 1,
          customerName: "$customer.name",
          customerCity: "$customer.city"
        }
      },
      { $sort: { amount: -1 } }
    ]);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 3. Find orders where the amount is greater than Rs. 500
router.get('/high-value-orders', async (req, res) => {
  try {
    const result = await Order.aggregate([
      {
        $match: {
          amount: { $gt: 500 }
        }
      },
      {
        $lookup: {
          from: "customers",
          localField: "customerId",
          foreignField: "_id",
          as: "customer"
        }
      },
      {
        $unwind: "$customer"
      },
      {
        $project: {
          orderId: "$_id",
          product: 1,
          amount: 1,
          customerName: "$customer.name",
          customerCity: "$customer.city"
        }
      },
      { $sort: { amount: -1 } }
    ]);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 4. Calculate the average order amount per customer
router.get('/customer-averages', async (req, res) => {
  try {
    const result = await Order.aggregate([
      {
        $group: {
          _id: "$customerId",
          averageAmount: { $avg: "$amount" },
          totalAmount: { $sum: "$amount" },
          orderCount: { $sum: 1 }
        }
      },
      {
        $lookup: {
          from: "customers",
          localField: "_id",
          foreignField: "_id",
          as: "customerInfo"
        }
      },
      {
        $unwind: "$customerInfo"
      },
      {
        $project: {
          customerId: "$_id",
          customerName: "$customerInfo.name",
          city: "$customerInfo.city",
          averageAmount: { $round: ["$averageAmount", 2] },
          totalAmount: 1,
          orderCount: 1
        }
      },
      { $sort: { averageAmount: -1 } }
    ]);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 5. Retrieve all orders with customer details, ensuring each order has an associated customer record
router.get('/complete-orders', async (req, res) => {
  try {
    const result = await Order.aggregate([
      {
        $lookup: {
          from: "customers",
          localField: "customerId",
          foreignField: "_id",
          as: "customer"
        }
      },
      {
        $match: {
          "customer.0": { $exists: true }
        }
      },
      {
        $unwind: "$customer"
      },
      {
        $project: {
          orderId: "$_id",
          product: 1,
          amount: 1,
          customerId: 1,
          customerDetails: {
            name: "$customer.name",
            city: "$customer.city"
          }
        }
      },
      { $sort: { orderId: 1 } }
    ]);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
