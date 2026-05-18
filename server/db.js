const mysql = require('mysql2/promise');

const pool = mysql.createPool({
    host: 'db.ai-meta.kr',
    user: 'team3',
    password: '1234',
    database: 'team3',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

module.exports = pool;
