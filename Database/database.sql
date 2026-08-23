-- Replace 'your_mysql_password' with a strong password of your choice,
-- and use the same value for DB_PASSWORD in Backend/.env
CREATE USER 'diet'@'%' IDENTIFIED BY 'your_mysql_password';
GRANT ALL PRIVILEGES ON diet.* TO 'diet'@'%';
CREATE DATABASE diet;
USE diet;

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    fullname VARCHAR(100) NOT NULL,
    password VARCHAR(255) NOT NULL
);

SELECT * FROM users;