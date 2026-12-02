<?php
/**
 * Database Connection Configuration (PDO + MySQL)
 * Place inside: htdocs/marzia-portfolio/config/db.php
 */

declare(strict_types=1);

$dbHost = getenv('DB_HOST') ?: 'sql308.infinityfree.com';
$dbName = getenv('DB_NAME') ?: 'if0_43225193_contact';
$dbUser = getenv('DB_USER') ?: 'if0_43225193';
$dbPass = getenv('DB_PASS') ?: 'vJtS4Tkggggqcuz'; // Default XAMPP MySQL password is empty

$dsn = "mysql:host={$dbHost};dbname={$dbName};charset=utf8mb4";

$options = [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES   => false,
];

try {
    $pdo = new PDO($dsn, $dbUser, $dbPass, $options);
} catch (PDOException $e) {
    error_log('Database connection error: ' . $e->getMessage());
    http_response_code(500);
    exit('Database connection could not be established. Please check XAMPP MySQL.');
}
