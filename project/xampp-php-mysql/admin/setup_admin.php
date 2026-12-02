<?php
/**
 * One-Time Admin Account Setup
 * Locks automatically once an admin record exists in `admin_users`.
 */

declare(strict_types=1);

session_start();
require_once __DIR__ . '/../config/db.php';

// Check if an admin already exists
$existingCount = (int)$pdo->query('SELECT COUNT(*) FROM admin_users')->fetchColumn();
if ($existingCount > 0) {
    header('Location: login.php');
    exit;
}

$error = '';
if (empty($_SESSION['csrf_token'])) {
    $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $csrf = (string)($_POST['csrf_token'] ?? '');
    if (!hash_equals($_SESSION['csrf_token'], $csrf)) {
        $error = 'Invalid security token. Please refresh and try again.';
    } else {
        $username = trim((string)($_POST['username'] ?? ''));
        $password = (string)($_POST['password'] ?? '');
        $confirm  = (string)($_POST['confirm_password'] ?? '');

        if (strlen($username) < 3 || strlen($password) < 8) {
            $error = 'Username must be at least 3 characters and password at least 8 characters.';
        } elseif ($password !== $confirm) {
            $error = 'Passwords do not match.';
        } else {
            $hash = password_hash($password, PASSWORD_DEFAULT);
            $stmt = $pdo->prepare('INSERT INTO admin_users (username, password_hash) VALUES (:u, :h)');
            $stmt->execute([':u' => $username, ':h' => $hash]);
            header('Location: login.php?setup=1');
            exit;
        }
    }
}
?>
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Admin Setup — Marzia Rahman Portfolio</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
  <link href="../assets/css/style.css" rel="stylesheet">
</head>
<body class="bg-navy min-vh-100 d-flex align-items-center justify-content-center p-3">
  <div class="navy-card shadow-sm p-4 p-md-5" style="max-width: 440px; width: 100%;">
    <h1 class="h3 font-display mb-2 text-white">First-Time Admin Setup</h1>
    <p class="text-muted small mb-4">Create your administrator account. Setup locks automatically afterward.</p>

    <?php if ($error !== ''): ?>
      <div class="alert alert-danger py-2 small" role="alert"><?= htmlspecialchars($error, ENT_QUOTES, 'UTF-8') ?></div>
    <?php endif; ?>

    <form method="POST" action="">
      <input type="hidden" name="csrf_token" value="<?= htmlspecialchars($_SESSION['csrf_token'], ENT_QUOTES, 'UTF-8') ?>">
      <div class="mb-3">
        <label class="form-label small fw-semibold">Username</label>
        <input type="text" name="username" class="form-control" required minlength="3" autocomplete="username">
      </div>
      <div class="mb-3">
        <label class="form-label small fw-semibold">Password</label>
        <input type="password" name="password" class="form-control" required minlength="8" autocomplete="new-password">
      </div>
      <div class="mb-4">
        <label class="form-label small fw-semibold">Confirm Password</label>
        <input type="password" name="confirm_password" class="form-control" required minlength="8" autocomplete="new-password">
      </div>
      <button type="submit" class="btn btn-gold w-100 py-2">Create Admin Account</button>
    </form>
  </div>
</body>
</html>
