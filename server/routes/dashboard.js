const express = require('express');
const router = express.Router();
const db = require('../db');

// Middleware to check admin role
const isAdmin = (req, res, next) => {
    if (req.session.user && req.session.user.username === 'root') {
        next();
    } else {
        res.status(403).json({ message: 'Unauthorized' });
    }
};

router.use(isAdmin);

// Get Dashboard Stats
router.get('/stats', async (req, res) => {
    try {
        // Daily Sales (Last 7 days for example)
        const [dailySales] = await db.query(`
            SELECT DATE(created_at) as date, SUM(total_price) as total 
            FROM Orders 
            WHERE status != 'pending' 
            GROUP BY DATE(created_at) 
            ORDER BY date DESC 
            LIMIT 7
        `);

        // Monthly Sales
        const [monthlySales] = await db.query(`
             SELECT STR_TO_DATE(CONCAT(YEAR(created_at), '-', MONTH(created_at), '-01'), '%Y-%m-%d') as month, SUM(total_price) as total
             FROM Orders
             WHERE status != 'pending'
             GROUP BY YEAR(created_at), MONTH(created_at)
             ORDER BY month DESC
             LIMIT 12
        `);

        // Bestsellers
        const [bestsellers] = await db.query(`
            SELECT p.name, SUM(oi.quantity) as sold
            FROM OrderItems oi
            JOIN Products p ON oi.product_id = p.id
            JOIN Orders o ON oi.order_id = o.id
            WHERE o.status != 'pending'
            GROUP BY p.id
            ORDER BY sold DESC
            LIMIT 5
        `);

        // Total Users
        const [userCount] = await db.query('SELECT COUNT(*) as count FROM Users');

        res.json({
            dailySales: dailySales.reverse(), // Chart usually needs chronological order
            monthlySales: monthlySales.reverse(),
            bestsellers,
            totalUsers: userCount[0].count
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
