<?php
/**
 * Protected Admin Dashboard — Dedicated Sections:
 * 1. Profile / About Info
 * 2. Projects Manager
 * 3. Contact Info & Messages
 */

declare(strict_types=1);

session_start();
if (empty($_SESSION['admin_id'])) {
    header('Location: login.php');
    exit;
}

require_once __DIR__ . '/../config/db.php';

if (empty($_SESSION['csrf_token'])) {
    $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
}

$feedback = '';
$activeTab = (string)($_GET['tab'] ?? 'profile');

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $csrf = (string)($_POST['csrf_token'] ?? '');
    if (!hash_equals($_SESSION['csrf_token'], $csrf)) {
        http_response_code(403);
        exit('Invalid CSRF token.');
    }

    $action = (string)($_POST['action'] ?? '');

    if ($action === 'save_profile') {
        $activeTab = 'profile';
        $stmt = $pdo->prepare(
            'UPDATE site_profile SET
               name_en = :ne, name_bn = :nb,
               role_kicker_en = :rke, role_kicker_bn = :rkb,
               hero_headline_en = :hhe, hero_headline_bn = :hhb,
               hero_lead_en = :hle, hero_lead_bn = :hlb,
               about_title_en = :ate, about_title_bn = :atb,
               bio_en = :be, bio_bn = :bb
             WHERE id = 1'
        );
        $stmt->execute([
            ':ne'  => trim((string)($_POST['name_en'] ?? '')),
            ':nb'  => trim((string)($_POST['name_bn'] ?? '')),
            ':rke' => trim((string)($_POST['role_kicker_en'] ?? '')),
            ':rkb' => trim((string)($_POST['role_kicker_bn'] ?? '')),
            ':hhe' => trim((string)($_POST['hero_headline_en'] ?? '')),
            ':hhb' => trim((string)($_POST['hero_headline_bn'] ?? '')),
            ':hle' => trim((string)($_POST['hero_lead_en'] ?? '')),
            ':hlb' => trim((string)($_POST['hero_lead_bn'] ?? '')),
            ':ate' => trim((string)($_POST['about_title_en'] ?? '')),
            ':atb' => trim((string)($_POST['about_title_bn'] ?? '')),
            ':be'  => trim((string)($_POST['bio_en'] ?? '')),
            ':bb'  => trim((string)($_POST['bio_bn'] ?? '')),
        ]);
        $feedback = 'Profile and About info updated.';
    } elseif ($action === 'save_contact_info') {
        $activeTab = 'contact';
        $stmt = $pdo->prepare(
            'UPDATE contact_settings SET
               email = :em, location_en = :le, location_bn = :lb,
               availability_en = :ae, availability_bn = :ab,
               github_url = :gh, linkedin_url = :li, facebook_url = :fb
             WHERE id = 1'
        );
        $stmt->execute([
            ':em' => trim((string)($_POST['email'] ?? '')),
            ':le' => trim((string)($_POST['location_en'] ?? '')),
            ':lb' => trim((string)($_POST['location_bn'] ?? '')),
            ':ae' => trim((string)($_POST['availability_en'] ?? '')),
            ':ab' => trim((string)($_POST['availability_bn'] ?? '')),
            ':gh' => trim((string)($_POST['github_url'] ?? '')),
            ':li' => trim((string)($_POST['linkedin_url'] ?? '')),
            ':fb' => trim((string)($_POST['facebook_url'] ?? '')),
        ]);
        $feedback = 'Contact info and social links updated.';
    } elseif ($action === 'toggle_read' && isset($_POST['id'])) {
        $activeTab = 'contact';
        $stmt = $pdo->prepare('UPDATE contact_messages SET is_read = NOT is_read WHERE id = :id');
        $stmt->execute([':id' => (int)$_POST['id']]);
        $feedback = 'Message status updated.';
    } elseif ($action === 'delete_message' && isset($_POST['id'])) {
        $activeTab = 'contact';
        $stmt = $pdo->prepare('DELETE FROM contact_messages WHERE id = :id');
        $stmt->execute([':id' => (int)$_POST['id']]);
        $feedback = 'Message removed.';
    } elseif ($action === 'add_project') {
        $activeTab = 'projects';
        $stmt = $pdo->prepare(
            'INSERT INTO portfolio_projects (title_en, title_bn, summary_en, summary_bn, category, tech_stack, project_year, live_url, github_url)
             VALUES (:te, :tb, :se, :sb, :cat, :tech, :yr, :live, :gh)'
        );
        $stmt->execute([
            ':te'   => trim((string)($_POST['title_en'] ?? '')),
            ':tb'   => trim((string)($_POST['title_bn'] ?? '')),
            ':se'   => trim((string)($_POST['summary_en'] ?? '')),
            ':sb'   => trim((string)($_POST['summary_bn'] ?? '')),
            ':cat'  => (string)($_POST['category'] ?? 'Full-Stack'),
            ':tech' => trim((string)($_POST['tech_stack'] ?? '')),
            ':yr'   => trim((string)($_POST['project_year'] ?? '2026')),
            ':live' => trim((string)($_POST['live_url'] ?? '#')),
            ':gh'   => trim((string)($_POST['github_url'] ?? '#')),
        ]);
        $feedback = 'New project added to portfolio.';
    } elseif ($action === 'delete_project' && isset($_POST['id'])) {
        $activeTab = 'projects';
        $stmt = $pdo->prepare('DELETE FROM portfolio_projects WHERE id = :id');
        $stmt->execute([':id' => (int)$_POST['id']]);
        $feedback = 'Project deleted.';
    }
}

$profile  = $pdo->query('SELECT * FROM site_profile WHERE id = 1 LIMIT 1')->fetch();
$contact  = $pdo->query('SELECT * FROM contact_settings WHERE id = 1 LIMIT 1')->fetch();
$messages = $pdo->query('SELECT * FROM contact_messages ORDER BY created_at DESC')->fetchAll();
$projects = $pdo->query('SELECT * FROM portfolio_projects ORDER BY id DESC')->fetchAll();
?>
<!doctype html>
<html lang="en" data-bs-theme="dark">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Admin Dashboard — Marzia Rahman Portfolio</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
  <link href="../assets/css/style.css" rel="stylesheet">
</head>
<body class="bg-navy min-vh-100">
  <nav class="navbar bg-navy-deep border-bottom border-navy px-4 py-3">
    <div class="container">
      <span class="navbar-brand font-display fw-semibold text-white">Marzia Rahman &middot; <span class="text-gold-bright">Admin</span></span>
      <div class="d-flex align-items-center gap-3">
        <a href="../index.php" class="btn btn-sm btn-outline-gold">View Site</a>
        <a href="logout.php" class="btn btn-sm btn-gold">Sign Out</a>
      </div>
    </div>
  </nav>

  <main class="container py-5">
    <?php if ($feedback !== ''): ?>
      <div class="alert alert-success rounded-3 small mb-4"><?= htmlspecialchars($feedback, ENT_QUOTES, 'UTF-8') ?></div>
    <?php endif; ?>

    <!-- Dedicated Admin Section Navigation -->
    <ul class="nav nav-pills gap-2 mb-4" id="adminTabs" role="tablist">
      <li class="nav-item">
        <button class="nav-link admin-pill <?= $activeTab === 'profile' ? 'active' : 'text-light border border-navy' ?>"
                data-bs-toggle="pill" data-bs-target="#tab-profile" type="button">
          Profile / About Info
        </button>
      </li>
      <li class="nav-item">
        <button class="nav-link admin-pill <?= $activeTab === 'projects' ? 'active' : 'text-light border border-navy' ?>"
                data-bs-toggle="pill" data-bs-target="#tab-projects" type="button">
          Projects Manager (<?= count($projects) ?>)
        </button>
      </li>
      <li class="nav-item">
        <button class="nav-link admin-pill <?= $activeTab === 'contact' ? 'active' : 'text-light border border-navy' ?>"
                data-bs-toggle="pill" data-bs-target="#tab-contact" type="button">
          Contact Info &amp; Messages (<?= count($messages) ?>)
        </button>
      </li>
    </ul>

    <div class="tab-content">
      <!-- Tab 1: Profile / About Info -->
      <div class="tab-pane fade <?= $activeTab === 'profile' ? 'show active' : '' ?>" id="tab-profile">
        <div class="navy-card p-4">
          <h2 class="h4 font-display mb-3">Profile &amp; About Biography</h2>
          <form method="POST" class="row g-3">
            <input type="hidden" name="csrf_token" value="<?= htmlspecialchars($_SESSION['csrf_token'], ENT_QUOTES, 'UTF-8') ?>">
            <input type="hidden" name="action" value="save_profile">
            <div class="col-md-6">
              <label class="form-label small fw-semibold">Name (English)</label>
              <input type="text" name="name_en" class="form-control" value="<?= htmlspecialchars((string)($profile['name_en'] ?? ''), ENT_QUOTES, 'UTF-8') ?>" required>
            </div>
            <div class="col-md-6">
              <label class="form-label small fw-semibold">Name (Bangla)</label>
              <input type="text" name="name_bn" class="form-control" value="<?= htmlspecialchars((string)($profile['name_bn'] ?? ''), ENT_QUOTES, 'UTF-8') ?>" required>
            </div>
            <div class="col-md-6">
              <label class="form-label small fw-semibold">Location &amp; Role (English)</label>
              <input type="text" name="role_kicker_en" class="form-control" value="<?= htmlspecialchars((string)($profile['role_kicker_en'] ?? ''), ENT_QUOTES, 'UTF-8') ?>" required>
            </div>
            <div class="col-md-6">
              <label class="form-label small fw-semibold">Location &amp; Role (Bangla)</label>
              <input type="text" name="role_kicker_bn" class="form-control" value="<?= htmlspecialchars((string)($profile['role_kicker_bn'] ?? ''), ENT_QUOTES, 'UTF-8') ?>" required>
            </div>
            <div class="col-md-6">
              <label class="form-label small fw-semibold">Hero Headline (English)</label>
              <input type="text" name="hero_headline_en" class="form-control" value="<?= htmlspecialchars((string)($profile['hero_headline_en'] ?? ''), ENT_QUOTES, 'UTF-8') ?>" required>
            </div>
            <div class="col-md-6">
              <label class="form-label small fw-semibold">Hero Headline (Bangla)</label>
              <input type="text" name="hero_headline_bn" class="form-control" value="<?= htmlspecialchars((string)($profile['hero_headline_bn'] ?? ''), ENT_QUOTES, 'UTF-8') ?>" required>
            </div>
            <div class="col-md-6">
              <label class="form-label small fw-semibold">Hero Lead (English)</label>
              <textarea name="hero_lead_en" class="form-control" rows="2" required><?= htmlspecialchars((string)($profile['hero_lead_en'] ?? ''), ENT_QUOTES, 'UTF-8') ?></textarea>
            </div>
            <div class="col-md-6">
              <label class="form-label small fw-semibold">Hero Lead (Bangla)</label>
              <textarea name="hero_lead_bn" class="form-control" rows="2" required><?= htmlspecialchars((string)($profile['hero_lead_bn'] ?? ''), ENT_QUOTES, 'UTF-8') ?></textarea>
            </div>
            <div class="col-md-6">
              <label class="form-label small fw-semibold">About Title (English)</label>
              <input type="text" name="about_title_en" class="form-control" value="<?= htmlspecialchars((string)($profile['about_title_en'] ?? ''), ENT_QUOTES, 'UTF-8') ?>" required>
            </div>
            <div class="col-md-6">
              <label class="form-label small fw-semibold">About Title (Bangla)</label>
              <input type="text" name="about_title_bn" class="form-control" value="<?= htmlspecialchars((string)($profile['about_title_bn'] ?? ''), ENT_QUOTES, 'UTF-8') ?>" required>
            </div>
            <div class="col-md-6">
              <label class="form-label small fw-semibold">Bio (English)</label>
              <textarea name="bio_en" class="form-control" rows="4" required><?= htmlspecialchars((string)($profile['bio_en'] ?? ''), ENT_QUOTES, 'UTF-8') ?></textarea>
            </div>
            <div class="col-md-6">
              <label class="form-label small fw-semibold">Bio (Bangla)</label>
              <textarea name="bio_bn" class="form-control" rows="4" required><?= htmlspecialchars((string)($profile['bio_bn'] ?? ''), ENT_QUOTES, 'UTF-8') ?></textarea>
            </div>
            <div class="col-12">
              <button type="submit" class="btn btn-gold px-4">Save Profile Info</button>
            </div>
          </form>
        </div>
      </div>

      <!-- Tab 2: Projects Manager -->
      <div class="tab-pane fade <?= $activeTab === 'projects' ? 'show active' : '' ?>" id="tab-projects">
        <div class="row g-4">
          <div class="col-lg-5">
            <div class="navy-card p-4">
              <h2 class="h4 font-display mb-3">Add Portfolio Project</h2>
              <form method="POST">
                <input type="hidden" name="csrf_token" value="<?= htmlspecialchars($_SESSION['csrf_token'], ENT_QUOTES, 'UTF-8') ?>">
                <input type="hidden" name="action" value="add_project">
                <div class="mb-2">
                  <label class="form-label small fw-semibold">Title (English)</label>
                  <input type="text" name="title_en" class="form-control form-control-sm" required>
                </div>
                <div class="mb-2">
                  <label class="form-label small fw-semibold">Title (Bangla)</label>
                  <input type="text" name="title_bn" class="form-control form-control-sm" required>
                </div>
                <div class="row g-2 mb-2">
                  <div class="col-7">
                    <label class="form-label small fw-semibold">Category</label>
                    <select name="category" class="form-select form-select-sm">
                      <option value="Full-Stack">Full-Stack</option>
                      <option value="Frontend">Frontend</option>
                      <option value="PHP & MySQL">PHP &amp; MySQL</option>
                    </select>
                  </div>
                  <div class="col-5">
                    <label class="form-label small fw-semibold">Year</label>
                    <input type="text" name="project_year" class="form-control form-control-sm" value="2026" required>
                  </div>
                </div>
                <div class="mb-2">
                  <label class="form-label small fw-semibold">Tech Stack</label>
                  <input type="text" name="tech_stack" class="form-control form-control-sm" required>
                </div>
                <div class="mb-2">
                  <label class="form-label small fw-semibold">Summary (English)</label>
                  <textarea name="summary_en" class="form-control form-control-sm" rows="2" required></textarea>
                </div>
                <div class="mb-2">
                  <label class="form-label small fw-semibold">Summary (Bangla)</label>
                  <textarea name="summary_bn" class="form-control form-control-sm" rows="2" required></textarea>
                </div>
                <div class="mb-3">
                  <label class="form-label small fw-semibold">GitHub URL</label>
                  <input type="text" name="github_url" class="form-control form-control-sm" value="https://github.com/marziarahman">
                </div>
                <button type="submit" class="btn btn-gold w-100">Add Project</button>
              </form>
            </div>
          </div>

          <div class="col-lg-7">
            <div class="navy-card p-4">
              <h2 class="h4 font-display mb-3">Saved Projects (<?= count($projects) ?>)</h2>
              <div class="d-flex flex-column gap-3">
                <?php foreach ($projects as $proj): ?>
                  <div class="p-3 rounded-3 border border-navy d-flex justify-content-between align-items-start gap-3">
                    <div>
                      <div class="small text-muted">
                        <?= htmlspecialchars($proj['category'], ENT_QUOTES, 'UTF-8') ?> &middot; <?= htmlspecialchars($proj['project_year'], ENT_QUOTES, 'UTF-8') ?>
                      </div>
                      <div class="fw-semibold"><?= htmlspecialchars($proj['title_en'], ENT_QUOTES, 'UTF-8') ?></div>
                      <div class="small text-muted"><?= htmlspecialchars($proj['tech_stack'], ENT_QUOTES, 'UTF-8') ?></div>
                    </div>
                    <form method="POST">
                      <input type="hidden" name="csrf_token" value="<?= htmlspecialchars($_SESSION['csrf_token'], ENT_QUOTES, 'UTF-8') ?>">
                      <input type="hidden" name="action" value="delete_project">
                      <input type="hidden" name="id" value="<?= (int)$proj['id'] ?>">
                      <button type="submit" class="btn btn-sm btn-outline-danger">Delete</button>
                    </form>
                  </div>
                <?php endforeach; ?>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Tab 3: Contact Info & Incoming Messages -->
      <div class="tab-pane fade <?= $activeTab === 'contact' ? 'show active' : '' ?>" id="tab-contact">
        <div class="row g-4">
          <div class="col-lg-5">
            <div class="navy-card p-4">
              <h2 class="h4 font-display mb-3">Contact Info &amp; Social Links</h2>
              <form method="POST" class="space-y-2">
                <input type="hidden" name="csrf_token" value="<?= htmlspecialchars($_SESSION['csrf_token'], ENT_QUOTES, 'UTF-8') ?>">
                <input type="hidden" name="action" value="save_contact_info">
                <div class="mb-2">
                  <label class="form-label small fw-semibold">Public Email</label>
                  <input type="email" name="email" class="form-control form-control-sm" value="<?= htmlspecialchars((string)($contact['email'] ?? ''), ENT_QUOTES, 'UTF-8') ?>" required>
                </div>
                <div class="mb-2">
                  <label class="form-label small fw-semibold">Location (English)</label>
                  <input type="text" name="location_en" class="form-control form-control-sm" value="<?= htmlspecialchars((string)($contact['location_en'] ?? ''), ENT_QUOTES, 'UTF-8') ?>" required>
                </div>
                <div class="mb-2">
                  <label class="form-label small fw-semibold">Location (Bangla)</label>
                  <input type="text" name="location_bn" class="form-control form-control-sm" value="<?= htmlspecialchars((string)($contact['location_bn'] ?? ''), ENT_QUOTES, 'UTF-8') ?>" required>
                </div>
                <div class="mb-2">
                  <label class="form-label small fw-semibold">Availability (English)</label>
                  <input type="text" name="availability_en" class="form-control form-control-sm" value="<?= htmlspecialchars((string)($contact['availability_en'] ?? ''), ENT_QUOTES, 'UTF-8') ?>" required>
                </div>
                <div class="mb-2">
                  <label class="form-label small fw-semibold">Availability (Bangla)</label>
                  <input type="text" name="availability_bn" class="form-control form-control-sm" value="<?= htmlspecialchars((string)($contact['availability_bn'] ?? ''), ENT_QUOTES, 'UTF-8') ?>" required>
                </div>
                <div class="mb-2">
                  <label class="form-label small fw-semibold">GitHub URL</label>
                  <input type="url" name="github_url" class="form-control form-control-sm" value="<?= htmlspecialchars((string)($contact['github_url'] ?? ''), ENT_QUOTES, 'UTF-8') ?>">
                </div>
                <div class="mb-2">
                  <label class="form-label small fw-semibold">LinkedIn URL</label>
                  <input type="url" name="linkedin_url" class="form-control form-control-sm" value="<?= htmlspecialchars((string)($contact['linkedin_url'] ?? ''), ENT_QUOTES, 'UTF-8') ?>">
                </div>
                <div class="mb-3">
                  <label class="form-label small fw-semibold">Facebook URL</label>
                  <input type="url" name="facebook_url" class="form-control form-control-sm" value="<?= htmlspecialchars((string)($contact['facebook_url'] ?? ''), ENT_QUOTES, 'UTF-8') ?>">
                </div>
                <button type="submit" class="btn btn-gold w-100">Save Contact Info</button>
              </form>
            </div>
          </div>

          <div class="col-lg-7">
            <div class="navy-card p-4">
              <h2 class="h4 font-display mb-3">Incoming Messages (<?= count($messages) ?>)</h2>
              <?php if (count($messages) === 0): ?>
                <p class="text-muted mb-0">No messages submitted yet.</p>
              <?php else: ?>
                <div class="d-flex flex-column gap-3">
                  <?php foreach ($messages as $msg): ?>
                    <div class="p-3 rounded-3 border border-navy">
                      <div class="d-flex justify-content-between align-items-start gap-2">
                        <div>
                          <span class="small fw-semibold <?= $msg['is_read'] ? 'text-muted' : 'text-gold-bright' ?>">
                            <?= $msg['is_read'] ? 'Read' : 'Unread' ?>
                          </span>
                          <span class="small fw-semibold ms-2"><?= htmlspecialchars($msg['name'], ENT_QUOTES, 'UTF-8') ?></span>
                          <span class="small text-muted ms-1">(<?= htmlspecialchars($msg['email'], ENT_QUOTES, 'UTF-8') ?>)</span>
                        </div>
                        <div class="d-flex gap-1">
                          <form method="POST">
                            <input type="hidden" name="csrf_token" value="<?= htmlspecialchars($_SESSION['csrf_token'], ENT_QUOTES, 'UTF-8') ?>">
                            <input type="hidden" name="action" value="toggle_read">
                            <input type="hidden" name="id" value="<?= (int)$msg['id'] ?>">
                            <button type="submit" class="btn btn-sm btn-outline-gold"><?= $msg['is_read'] ? 'Mark Unread' : 'Mark Read' ?></button>
                          </form>
                          <form method="POST">
                            <input type="hidden" name="csrf_token" value="<?= htmlspecialchars($_SESSION['csrf_token'], ENT_QUOTES, 'UTF-8') ?>">
                            <input type="hidden" name="action" value="delete_message">
                            <input type="hidden" name="id" value="<?= (int)$msg['id'] ?>">
                            <button type="submit" class="btn btn-sm btn-outline-danger">Delete</button>
                          </form>
                        </div>
                      </div>
                      <div class="fw-medium mt-2"><?= htmlspecialchars($msg['subject'], ENT_QUOTES, 'UTF-8') ?></div>
                      <div class="small text-muted mt-1"><?= nl2br(htmlspecialchars($msg['message'], ENT_QUOTES, 'UTF-8')) ?></div>
                    </div>
                  <?php endforeach; ?>
                </div>
              <?php endif; ?>
            </div>
          </div>
        </div>
      </div>
    </div>
  </main>

  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
</body>
</html>
