# XAMPP setup

The PHP/MySQL version is available directly from this folder:

1. Start **Apache** and **MySQL** in the XAMPP Control Panel.
2. Import `database.sql` using `http://localhost/phpmyadmin`.
3. Visit `http://localhost/website/project/`.
4. Create your first administrator account at `http://localhost/website/project/admin/setup_admin.php`.

The default database settings are XAMPP's `root` user with an empty password. Change `config/db.php` or set `DB_HOST`, `DB_NAME`, `DB_USER`, and `DB_PASS` if your MySQL setup uses different credentials.

The original PHP-only bundle is also retained in `xampp-php-mysql/`.
