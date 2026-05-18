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

// Get All Users
router.get('/', async (req, res) => {
    try {
        const [users] = await db.query('SELECT id, username, name, email, phone, role, created_at FROM Users ORDER BY created_at DESC');
        res.json(users);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});

// Delete User (Ban/Kick)
router.delete('/:id', async (req, res) => {
    try {
        await db.query('DELETE FROM Users WHERE id = ?', [req.params.id]);
        res.json({ message: 'User deleted' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
