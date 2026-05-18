const express = require('express');
const router = express.Router();
const db = require('../db');

// Create Order
router.post('/', async (req, res) => {
    const { user_id, guest_password, guest_info, items, total_price } = req.body;
    // items: [{ product_id, quantity, price }]

    const connection = await db.getConnection();
    try {
        await connection.beginTransaction();

        // 1. Insert Order
        const [orderResult] = await connection.query(
            'INSERT INTO Orders (user_id, guest_password, guest_info, total_price) VALUES (?, ?, ?, ?)',
            [user_id || null, guest_password || null, JSON.stringify(guest_info) || null, total_price]
        );
        const orderId = orderResult.insertId;

        // 2. Insert Order Items & Update Stock
        for (const item of items) {
            await connection.query(
                'INSERT INTO OrderItems (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)',
                [orderId, item.product_id, item.quantity, item.price]
            );

            // Decrease Stock
            await connection.query(
                'UPDATE Products SET stock = stock - ? WHERE id = ?',
                [item.quantity, item.product_id]
            );
        }

        await connection.commit();
        res.status(201).json({ message: 'Order placed successfully', orderId });
    } catch (err) {
        await connection.rollback();
        console.error(err);
        res.status(500).json({ message: 'Order failed' });
    } finally {
        connection.release();
    }
});

// Admin: Get All Orders
router.get('/admin', async (req, res) => {
    if (!req.session.user || req.session.user.username !== 'ROOT') {
        return res.status(403).json({ message: 'Unauthorized' });
    }
    try {
        const [orders] = await db.query('SELECT * FROM Orders ORDER BY created_at DESC');
        res.json(orders);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});

// User: Get My Orders
router.get('/my', async (req, res) => {
    if (!req.session.user) {
        return res.status(401).json({ message: 'Unauthorized' });
    }
    try {
        const [orders] = await db.query('SELECT * FROM Orders WHERE user_id = ? ORDER BY created_at DESC', [req.session.user.id]);
        res.json(orders);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});

// Admin: Update Order Status
router.put('/:id/status', async (req, res) => {
    if (!req.session.user || req.session.user.username !== 'ROOT') {
        return res.status(403).json({ message: 'Unauthorized' });
    }
    const { status, tracking_number } = req.body;
    try {
        await db.query(
            'UPDATE Orders SET status = ?, tracking_number = ? WHERE id = ?',
            [status, tracking_number, req.params.id]
        );
        res.json({ message: 'Order status updated' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
