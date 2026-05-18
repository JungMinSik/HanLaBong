const express = require('express');
const router = express.Router();
const db = require('../db');

// Get all products (with search and category filter)
router.get('/', async (req, res) => {
    const { q, category } = req.query;
    let query = 'SELECT * FROM Products';
    let params = [];
    let conditions = [];

    if (q) {
        conditions.push('(name LIKE ? OR description LIKE ?)');
        params.push(`%${q}%`, `%${q}%`);
    }

    if (category) {
        conditions.push('category = ?');
        params.push(category);
    }

    if (conditions.length > 0) {
        query += ' WHERE ' + conditions.join(' AND ');
    }

    try {
        const [products] = await db.query(query, params);
        res.json(products);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});

// Get single product
router.get('/:id', async (req, res) => {
    try {
        const [products] = await db.query('SELECT * FROM Products WHERE id = ?', [req.params.id]);
        if (products.length === 0) return res.status(404).json({ message: 'Product not found' });
        res.json(products[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});

// Admin: Create Product
router.post('/', async (req, res) => {
    if (!req.session.user || req.session.user.username !== 'ROOT') {
        return res.status(403).json({ message: 'Unauthorized' });
    }

    const { name, price, description, image, category, stock } = req.body;
    try {
        await db.query(
            'INSERT INTO Products (name, price, description, image, category, stock) VALUES (?, ?, ?, ?, ?, ?)',
            [name, price, description, image, category, stock]
        );
        res.status(201).json({ message: 'Product created' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});

// Admin: Update Stock/Product (Simplified)
router.put('/:id', async (req, res) => {
    if (!req.session.user || req.session.user.username !== 'ROOT') {
        return res.status(403).json({ message: 'Unauthorized' });
    }
    const { name, price, description, image, category, stock } = req.body;
    try {
        await db.query(
            'UPDATE Products SET name=?, price=?, description=?, image=?, category=?, stock=? WHERE id=?',
            [name, price, description, image, category, stock, req.params.id]
        );
        res.json({ message: 'Product updated' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});

// Admin: Delete Product
router.delete('/:id', async (req, res) => {
    if (!req.session.user || req.session.user.username !== 'ROOT') {
        return res.status(403).json({ message: 'Unauthorized' });
    }
    try {
        await db.query('DELETE FROM Products WHERE id = ?', [req.params.id]);
        res.json({ message: 'Product deleted' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
