const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const session = require('express-session');
const path = require('path');
const db = require('./db');
require('dotenv').config();

const app = express();
const PORT = 3000;

// Middleware
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} ${req.method} ${req.url}`);
    next();
});

// CORS config
app.use(cors({
    origin: 'http://localhost:5173', // Vite default port
    credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(session({
    secret: 'hanlabong_secret_key', // In production, use env variable
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: false, // Set to true if using HTTPS
        httpOnly: true,
        maxAge: 1000 * 60 * 60 * 24 // 1 day
    }
}));

// Static files (Images)
// Serving from the root 'Image' folder as requested.
// Assumes 'Image' folder is at the parent level relative to 'server'.
app.use('/image', express.static(path.join(__dirname, '../Image')));

// Routes
const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');
const orderRoutes = require('./routes/orders');
const userRoutes = require('./routes/users');
const dashboardRoutes = require('./routes/dashboard');

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/users', userRoutes);
app.use('/api/dashboard', dashboardRoutes);

// Test Route
app.get('/', (req, res) => {
    res.send('Han LaBong API Server Running');
});

// Create tables if not exist (Simple migration for demo)
// In production, use a migration tool.
const fs = require('fs');
// Initialize Database
const initDb = async () => {
    try {
        // MySQL Schema
        const userTable = `
            CREATE TABLE IF NOT EXISTS Users (
                id INT AUTO_INCREMENT PRIMARY KEY,
                username VARCHAR(255) NOT NULL UNIQUE,
                password VARCHAR(255) NOT NULL,
                name VARCHAR(255) NOT NULL,
                email VARCHAR(255),
                phone VARCHAR(50),
                address TEXT,
                role VARCHAR(50) DEFAULT 'customer',
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `;

        const productTable = `
            CREATE TABLE IF NOT EXISTS Products (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                price INT NOT NULL,
                description TEXT,
                image VARCHAR(255),
                category VARCHAR(100),
                stock INT DEFAULT 0,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `;

        const orderTable = `
            CREATE TABLE IF NOT EXISTS Orders (
                id INT AUTO_INCREMENT PRIMARY KEY,
                user_id INT,
                guest_password VARCHAR(255),
                guest_info TEXT, -- JSON stored as text
                total_price INT NOT NULL,
                status VARCHAR(50) DEFAULT 'pending',
                tracking_number VARCHAR(255),
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (user_id) REFERENCES Users(id)
            )
        `;

        const orderItemTable = `
            CREATE TABLE IF NOT EXISTS OrderItems (
                id INT AUTO_INCREMENT PRIMARY KEY,
                order_id INT NOT NULL,
                product_id INT NOT NULL,
                quantity INT NOT NULL,
                price INT NOT NULL,
                FOREIGN KEY (order_id) REFERENCES Orders(id),
                FOREIGN KEY (product_id) REFERENCES Products(id)
            )
        `;

        await db.query(userTable);
        await db.query(productTable);
        await db.query(orderTable);
        await db.query(orderItemTable);

        // Seed Products if empty
        const [rows] = await db.query('SELECT count(*) as count FROM Products');
        if (rows[0].count === 0) {
            console.log('Seeding products...');
            const products = [
                { name: 'Premium HallaBong Box', price: 45000, image: 'Box.jpeg', category: 'Gift Set', description: 'Premium HallaBong grown in Jeju.' },
                { name: 'Jeju Chocolate Set', price: 15000, image: 'Chocolate.jpeg', category: 'Dessert', description: 'Sweet chocolates made with Jeju tangerines.' },
                { name: 'Organic Tangerine Jam', price: 12000, image: 'Jam.jpeg', category: 'Food', description: 'Organic jam with fresh tangerine pulp.' },
                { name: '100% Tangerine Juice', price: 8000, image: 'Juice.jpeg', category: 'Beverage', description: 'Freshly squeezed tangerine juice.' },
                // New Products
                { name: 'HallaBong Scented Lip Balm', price: 6000, image: 'lip_balm.jpeg', category: 'Beauty', description: 'Moisturizing lip balm with HallaBong scent.' },
                { name: 'Vitamin C Mask Pack (3ea)', price: 12000, image: 'mask_pack.jpeg', category: 'Beauty', description: 'Brightening mask pack rich in Vitamin C.' }
            ];

            for (const p of products) {
                await db.query(
                    'INSERT INTO Products (name, price, image, category, description, stock) VALUES (?, ?, ?, ?, ?, 100)',
                    [p.name, p.price, p.image, p.category, p.description]
                );
            }
        }

        // Seed Root User if missing
        const [adminUser] = await db.query("SELECT * FROM Users WHERE username = 'root'");
        if (adminUser.length === 0) {
            console.log('Seeding root user...');
            await db.query(
                "INSERT INTO Users (username, password, name, email, role) VALUES ('root', '1234', 'Administrator', 'admin@hanlabong.com', 'admin')"
            );
        }

        console.log('Database initialized successfully');
    } catch (err) {
        console.error('Error initializing database:', err);
    }
};

app.listen(PORT, async () => {
    await initDb();
    console.log(`Server running on http://localhost:${PORT}`);
});
