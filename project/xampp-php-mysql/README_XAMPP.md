# Marzia Rahman Portfolio — XAMPP & VS Code Setup Guide

## Folder Structure
```
marzia-portfolio/
├── index.php                  # Bilingual Bootstrap 5 + PHP portfolio frontend
├── database.sql               # MySQL schema + initial project rows
├── config/
│   └── db.php                 # PDO MySQL connection
├── api/
│   └── submit_contact.php     # Contact form JSON endpoint (PDO prepared insert)
├── admin/
│   ├── setup_admin.php        # One-time admin account creation (password_hash)
│   ├── login.php              # Secure PHP session login (password_verify + CSRF)
│   ├── dashboard.php          # View contact messages & manage portfolio projects
│   └── logout.php             # Session cleanup
└── assets/
    ├── css/style.css          # Soft pink & white aesthetic theme + animations
    └── js/main.js             # EN/BN bilingual toggle, scroll reveal, AJAX form
```

## Quick Start in XAMPP + VS Code
1. Start **Apache** and **MySQL** from the XAMPP Control Panel.
2. Copy the `xampp-php-mysql` folder into `C:\xampp\htdocs\marzia-portfolio` (or `/Applications/XAMPP/htdocs/marzia-portfolio` on macOS).
3. Open `http://localhost/phpmyadmin`, click **Import**, and import `database.sql`.
4. Open `http://localhost/marzia-portfolio/` in your browser.
5. Click **Admin Panel** (`http://localhost/marzia-portfolio/admin/setup_admin.php`) to create your first admin username and password.
