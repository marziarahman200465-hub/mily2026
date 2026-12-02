-- ============================================================
-- Marzia Rahman Portfolio — MySQL Database Schema (XAMPP)
-- Import this file into phpMyAdmin (http://localhost/phpmyadmin)
-- ============================================================

CREATE DATABASE IF NOT EXISTS `marzia_portfolio`
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `marzia_portfolio`;

-- 1. Profile & About Info Table (Editable from Admin Panel)
CREATE TABLE IF NOT EXISTS `site_profile` (
  `id` TINYINT UNSIGNED PRIMARY KEY DEFAULT 1,
  `name_en` VARCHAR(120) NOT NULL,
  `name_bn` VARCHAR(120) NOT NULL,
  `role_kicker_en` VARCHAR(180) NOT NULL,
  `role_kicker_bn` VARCHAR(180) NOT NULL,
  `hero_headline_en` VARCHAR(240) NOT NULL,
  `hero_headline_bn` VARCHAR(240) NOT NULL,
  `hero_lead_en` TEXT NOT NULL,
  `hero_lead_bn` TEXT NOT NULL,
  `about_title_en` VARCHAR(240) NOT NULL,
  `about_title_bn` VARCHAR(240) NOT NULL,
  `bio_en` TEXT NOT NULL,
  `bio_bn` TEXT NOT NULL,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. Contact Info & Social Links Table (Editable from Admin Panel)
CREATE TABLE IF NOT EXISTS `contact_settings` (
  `id` TINYINT UNSIGNED PRIMARY KEY DEFAULT 1,
  `email` VARCHAR(160) NOT NULL,
  `location_en` VARCHAR(180) NOT NULL,
  `location_bn` VARCHAR(180) NOT NULL,
  `availability_en` VARCHAR(180) NOT NULL,
  `availability_bn` VARCHAR(180) NOT NULL,
  `github_url` VARCHAR(255) NOT NULL,
  `linkedin_url` VARCHAR(255) NOT NULL,
  `facebook_url` VARCHAR(255) NOT NULL,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. Contact Messages Table
CREATE TABLE IF NOT EXISTS `contact_messages` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(120) NOT NULL,
  `email` VARCHAR(160) NOT NULL,
  `subject` VARCHAR(200) NOT NULL,
  `message` TEXT NOT NULL,
  `is_read` TINYINT(1) NOT NULL DEFAULT 0,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. Portfolio Projects Table
CREATE TABLE IF NOT EXISTS `portfolio_projects` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `title_en` VARCHAR(180) NOT NULL,
  `title_bn` VARCHAR(180) NOT NULL,
  `summary_en` TEXT NOT NULL,
  `summary_bn` TEXT NOT NULL,
  `category` ENUM('Full-Stack', 'Frontend', 'PHP & MySQL') NOT NULL DEFAULT 'Full-Stack',
  `tech_stack` VARCHAR(255) NOT NULL,
  `project_year` VARCHAR(10) NOT NULL DEFAULT '2026',
  `live_url` VARCHAR(255) DEFAULT '#',
  `github_url` VARCHAR(255) DEFAULT '#',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. Admin Users Table (Passcodes stored exclusively as bcrypt/argon2 hashes)
CREATE TABLE IF NOT EXISTS `admin_users` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `username` VARCHAR(80) NOT NULL UNIQUE,
  `password_hash` VARCHAR(255) NOT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Seed Default Profile
INSERT INTO `site_profile`
  (`id`, `name_en`, `name_bn`, `role_kicker_en`, `role_kicker_bn`, `hero_headline_en`, `hero_headline_bn`, `hero_lead_en`, `hero_lead_bn`, `about_title_en`, `about_title_bn`, `bio_en`, `bio_bn`)
VALUES
  (
    1,
    'Marzia Rahman',
    'মারজিয়া রহমান',
    'Madaripur, Bangladesh · Full-Stack Web Developer',
    'মাদারীপুর, বাংলাদেশ · ফুল-স্ট্যাক ওয়েব ডেভেলপার',
    'Crafting warm, dependable web applications with clean code.',
    'পরিচ্ছন্ন কোড ও নান্দনিক ডিজাইনে আধুনিক ওয়েবসাইট নির্মাণ।',
    'Building responsive user interfaces and reliable MySQL-backed PHP applications for businesses and freelancers across Bangladesh and beyond.',
    'HTML, CSS, Bootstrap, JavaScript, PHP এবং MySQL ব্যবহার করে রেসপন্সিভ ফ্রন্টএন্ড এবং নির্ভরযোগ্য ফুল-স্ট্যাক ওয়েব অ্যাপ্লিকেশন তৈরি করি।',
    'Driven by craft, structured code, and continuous learning.',
    'নিখুঁত ডিজাইন, পরিচ্ছন্ন কোড এবং অবিরাম শেখার আগ্রহ।',
    'Hello! I am Marzia Rahman from Madaripur, Bangladesh. I specialize in full-stack web development using HTML, CSS, Bootstrap, JavaScript, PHP, and MySQL—combining welcoming interfaces with dependable relational databases.',
    'আসসালামু আলাইকুম! আমি মারজিয়া রহমান, বাংলাদেশের মাদারীপুর জেলা থেকে একজন ওয়েব ডেভেলপার। HTML, CSS, Bootstrap, JavaScript, PHP এবং MySQL ব্যবহার করে পূর্ণাঙ্গ ও ব্যবহারবান্ধব ওয়েবসাইট তৈরি করি।'
  )
ON DUPLICATE KEY UPDATE `id` = 1;

-- Seed Default Contact Settings
INSERT INTO `contact_settings`
  (`id`, `email`, `location_en`, `location_bn`, `availability_en`, `availability_bn`, `github_url`, `linkedin_url`, `facebook_url`)
VALUES
  (
    1,
    'marziarahman200465@gmail.com',
    'Madaripur, Dhaka Division, Bangladesh',
    'মাদারীপুর, ঢাকা বিভাগ, বাংলাদেশ',
    'Available for freelance projects & collaborations',
    'ফ্রিল্যান্স প্রজেক্ট ও কাজের জন্য প্রস্তুত',
    'https://github.com/marziarahman',
    'https://linkedin.com/in/marziarahman',
    'https://facebook.com'
  )
ON DUPLICATE KEY UPDATE `id` = 1;

-- Seed Initial Portfolio Projects
INSERT INTO `portfolio_projects`
  (`title_en`, `title_bn`, `summary_en`, `summary_bn`, `category`, `tech_stack`, `project_year`, `live_url`, `github_url`)
VALUES
  (
    'Moderne Boutique E-Commerce Store',
    'মডার্ন বুটিক ই-কমার্স স্টোর',
    'Responsive boutique storefront with product filtering, cart management, and PHP/MySQL order tracking.',
    'প্রোডাক্ট ফিল্টারিং, শপিং কার্ট এবং PHP ও MySQL অর্ডার ট্র্যাকিংসহ রেসপন্সিভ বুটিক ই-কমার্স ওয়েবসাইট।',
    'Full-Stack',
    'HTML5, CSS3, Bootstrap 5, JavaScript, PHP, MySQL',
    '2026',
    '#',
    'https://github.com/marziarahman'
  ),
  (
    'Zenith Clinic Appointment System',
    'জেনিথ ক্লিনিক অ্যাপয়েন্টমেন্ট সিস্টেম',
    'Online doctor scheduling portal with real-time slot validation and an administrative patient queue.',
    'রিয়েল-টাইম স্লট যাচাই এবং অ্যাডমিন রোগী ব্যবস্থাপনাসহ অনলাইন ডাক্তার অ্যাপয়েন্টমেন্ট পোর্টাল।',
    'PHP & MySQL',
    'Bootstrap 5, JavaScript, PHP 8 PDO, MySQL',
    '2025',
    '#',
    'https://github.com/marziarahman'
  ),
  (
    'Academic Student Management Portal',
    'শিক্ষার্থী তথ্য ব্যবস্থাপনা পোর্টাল',
    'Relational student roster, course enrollment dashboard, and GPA ledger built with secure PHP sessions.',
    'নিরাপদ PHP সেশন ব্যবহার করে নির্মিত শিক্ষার্থী তালিকা, কোর্স এনরোলমেন্ট এবং ফলাফল ব্যবস্থাপনা ড্যাশবোর্ড।',
    'PHP & MySQL',
    'HTML5, Bootstrap 5, PHP 8, MySQL',
    '2025',
    '#',
    'https://github.com/marziarahman'
  ),
  (
    'Terra Kitchen Menu & Table Reservation',
    'টেরা কিচেন মেনু ও টেবিল রিজার্ভেশন',
    'Clean restaurant landing showcase with interactive menu filtering and reservation booking form.',
    'ইন্টারঅ্যাক্টিভ মেনু ফিল্টারিং এবং টেবিল রিজার্ভেশন ফর্মসহ আধুনিক রেস্টুরেন্ট ওয়েবসাইট।',
    'Frontend',
    'HTML5, CSS3, Bootstrap 5, JavaScript',
    '2026',
    '#',
    'https://github.com/marziarahman'
  );
