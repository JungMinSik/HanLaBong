const express = require('express');
const router = express.Router();
const db = require('../db');

// Register
router.post('/register', async (req, res) => {
    const { username, password, name, email, phone, address } = req.body;
    try {
        // Check if user exists
        const [existing] = await db.query('SELECT * FROM Users WHERE username = ?', [username]);
        if (existing.length > 0) {
            return res.status(400).json({ message: 'Username already exists' });
        }

        // Insert user (Password hashing omitted for demo as requested simplification, strictly usually needed)
        await db.query(
            'INSERT INTO Users (username, password, name, email, phone, address) VALUES (?, ?, ?, ?, ?, ?)',
            [username, password, name, email, phone, address]
        );

        res.status(201).json({ message: 'User registered successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});

// Login
router.post('/login', async (req, res) => {
    const { username, password } = req.body;
    try {
        const [users] = await db.query('SELECT * FROM Users WHERE username = ?', [username]);
        if (users.length === 0) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        const user = users[0];
        if (user.password !== password) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        // Session
        req.session.user = {
            id: user.id,
            username: user.username,
            name: user.name,
            role: user.role,
            // Only 'ROOT' is manager as per prompt, but DB role also handled.
            // Prompt says: If ID is 'ROOT', redirect to admin.
            isAdmin: user.username === 'ROOT'
        };

        res.json({ message: 'Login successful', user: req.session.user });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});

// Logout
router.post('/logout', (req, res) => {
    req.session.destroy();
    res.clearCookie('connect.sid');
    res.json({ message: 'Logged out' });
});

// Check Session
router.get('/me', (req, res) => {
    if (req.session.user) {
        res.json({ user: req.session.user });
    } else {
        res.status(401).json({ message: 'Not authenticated' });
    }
});

// Update User Info
router.put('/update', async (req, res) => {
    if (!req.session.user) {
        return res.status(401).json({ message: 'Not authenticated' });
    }

    const { name, email, phone, address } = req.body;
    const userId = req.session.user.id;

    try {
        await db.query(
            'UPDATE Users SET name=?, email=?, phone=?, address=? WHERE id=?',
            [name, email, phone, address, userId]
        );

        // Update session info
        req.session.user.name = name;
        req.session.user.email = email;
        req.session.user.phone = phone; // Add these to session if needed for quick access
        req.session.user.address = address;

        res.json({ message: 'Profile updated successfully', user: req.session.user });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
