-- Create database
CREATE DATABASE IF NOT EXISTS test;
USE test;

-- Drop table if exists
DROP TABLE IF EXISTS users;

-- Create users table
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL,
  password VARCHAR(50) NOT NULL
);

-- Insert 20 sample records
INSERT INTO users (username, password) VALUES
('admin', 'admin123'),
('john_doe', 'password123'),
('jane_smith', 'qwerty123'),
('alice', 'alice2025'),
('bob', 'bobsecure'),
('charlie', 'charlie!'),
('david', 'letmein'),
('emma', 'mypassword'),
('frank', 'welcome1'),
('grace', 'gracepw'),
('henry', 'test123'),
('isabella', 'pw12345'),
('jack', 'jackpw'),
('kate', 'secretpw'),
('liam', 'liam2025'),
('mia', 'miapass'),
('noah', 'noahpass'),
('olivia', 'oliviasec'),
('peter', 'peterpw'),
('quinn', 'quinn123');
