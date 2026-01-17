-- RailSensus Database Schema
-- MySQL Database Setup (Based on ERD)
-- Compatible with phpMyAdmin

CREATE DATABASE IF NOT EXISTS railsensus_db;
USE railsensus_db;

-- Users Table
CREATE TABLE IF NOT EXISTS users (
  user_id INT PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(100) NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('Admin', 'User') DEFAULT 'User',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Lokomotif Table
CREATE TABLE IF NOT EXISTS lokomotif (
  loko_id INT PRIMARY KEY AUTO_INCREMENT,
  nomor_seri VARCHAR(20) NOT NULL,
  dipo_induk VARCHAR(10) NOT NULL,  -- ⚠️ CHANGED: NOT NULL (sesuai Android)
  status VARCHAR(255)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Kereta (Train) Table
CREATE TABLE IF NOT EXISTS kereta (
  ka_id INT PRIMARY KEY AUTO_INCREMENT,
  nama_ka VARCHAR(50) NOT NULL,
  nomor_ka VARCHAR(10) NOT NULL  -- ⚠️ CHANGED: NOT NULL (sesuai Android)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Sensus Table
CREATE TABLE IF NOT EXISTS sensus (
  sensus_id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  loko_id INT NOT NULL,
  ka_id INT NOT NULL,  -- ⚠️ CHANGED: Sekarang WAJIB (NOT NULL)
  trust_score INT DEFAULT 0,
  waktu_sensus DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
  FOREIGN KEY (loko_id) REFERENCES lokomotif(loko_id) ON DELETE CASCADE,
  FOREIGN KEY (ka_id) REFERENCES kereta(ka_id) ON DELETE CASCADE  -- ⚠️ CHANGED: CASCADE (tidak SET NULL)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Votes Table
CREATE TABLE IF NOT EXISTS votes (
  vote_id INT PRIMARY KEY AUTO_INCREMENT,
  sensus_id INT NOT NULL,
  user_id INT NOT NULL,
  tipe_vote ENUM('Valid', 'Invalid') NOT NULL,
  waktu_vote DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (sensus_id) REFERENCES sensus(sensus_id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
  UNIQUE KEY unique_user_vote (sensus_id, user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Create Indexes for Performance
CREATE INDEX idx_email ON users(email);
CREATE INDEX idx_username ON users(username);
CREATE INDEX idx_nomor_seri ON lokomotif(nomor_seri);
CREATE INDEX idx_waktu_sensus ON sensus(waktu_sensus);

-- Sample Data

-- Insert Admin User (password: admin123)
INSERT INTO users (username, email, password, role) VALUES
('admin', 'admin@railsensus.com', '$2a$08$xQ7VwIYKvqJx3eBxZlXl3uD8f0gvD8Z6FX6QMXgD7uxKr3C5VQ7nO', 'Admin');

-- Insert Sample Locomotives
INSERT INTO lokomotif (nomor_seri, dipo_induk, status) VALUES
('CC 201 83 40', 'SDT', 'Active'),
('CC 203 95 09', 'SGU', 'Active'),
('CC 204 03 01', 'YK', 'Active'),
('CC 206 13', 'SGU', 'Active');

-- Insert Sample Trains
INSERT INTO kereta (nama_ka, nomor_ka) VALUES
('Argo Parahyangan', '1'),
('Serayu', '290'),
('Kahuripan', '274'),
('Argo Wilis', '3');
