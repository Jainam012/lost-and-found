-- Create Lost & Found Database Schema
CREATE DATABASE IF NOT EXISTS lost_and_found;
USE lost_and_found;

-- Users Table (for tracking who reported items)
CREATE TABLE IF NOT EXISTS users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  email VARCHAR(255) NOT NULL UNIQUE,
  phone VARCHAR(20),
  name VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Items Table (Lost or Found items)
CREATE TABLE IF NOT EXISTS items (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  item_name VARCHAR(255) NOT NULL,
  description TEXT,
  category VARCHAR(50) NOT NULL,
  item_type ENUM('lost', 'found') NOT NULL,
  location VARCHAR(255) NOT NULL,
  report_date DATE NOT NULL,
  photo_url VARCHAR(500),
  status ENUM('open', 'resolved', 'archived') DEFAULT 'open',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_type_status (item_type, status),
  INDEX idx_category (category),
  INDEX idx_location (location),
  INDEX idx_created_at (created_at)
);

-- Messages Table (For user communication about items)
CREATE TABLE IF NOT EXISTS messages (
  id INT PRIMARY KEY AUTO_INCREMENT,
  item_id INT NOT NULL,
  sender_id INT NOT NULL,
  recipient_id INT NOT NULL,
  subject VARCHAR(255),
  message TEXT NOT NULL,
  email_sent VARCHAR(255),
  read_status TINYINT(1) DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (item_id) REFERENCES items(id) ON DELETE CASCADE,
  FOREIGN KEY (sender_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (recipient_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_recipient (recipient_id),
  INDEX idx_item (item_id),
  INDEX idx_created_at (created_at)
);

-- Create indexes for better query performance
CREATE INDEX idx_items_user ON items(user_id);
CREATE INDEX idx_messages_sender ON messages(sender_id);
