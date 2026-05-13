const mysql2 = require("mysql2");
require("dotenv").config();

const pool = mysql2
    .createPool({
        host: process.env.HOST || "localhost",
        user: process.env.USER || "root",
        password: process.env.PASSWORD || "root",
        port: process.env.PORT || 3306,
        database: process.env.DATABASE || "spotify",
    })
    .promise();

try {
    pool.query(`CREATE TABLE IF NOT EXISTS tracks(
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    photo_url VARCHAR(255),
    audio_url VARCHAR(255),
    genre VARCHAR(255),
    color VARCHAR(255)
)`);
} catch (error) {
    console.log(error.message);
}

module.exports = pool;
