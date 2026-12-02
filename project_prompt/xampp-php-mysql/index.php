<?php
/**
 * Marzia Rahman — Personal Portfolio Website (Bootstrap 5 + PHP + MySQL)
 * Place inside: C:\xampp\htdocs\marzia-portfolio\index.php
 */

declare(strict_types=1);
require_once __DIR__ . '/config/db.php';

$profile = $pdo->query('SELECT * FROM site_profile WHERE id = 1 LIMIT 1')->fetch() ?: [
    'name_en' => 'Marzia Rahman',
    'name_bn' => 'মারজিয়া রহমান',
    'role_kicker_en' => 'Madaripur, Bangladesh · Full-Stack Web Developer',
    'role_kicker_bn' => 'মাদারীপুর, বাংলাদেশ · ফুল-স্ট্যাক ওয়েব ডেভেলপার',
    'hero_headline_en' => 'Crafting dependable, refined web applications with clean code.',
    'hero_headline_bn' => 'পরিচ্ছন্ন কোড ও নান্দনিক ডিজাইনে আধুনিক ওয়েবসাইট নির্মাণ।',
    'hero_lead_en' => 'Building responsive interfaces and reliable MySQL-backed PHP applications.',
    'hero_lead_bn' => 'HTML, CSS, Bootstrap, JavaScript, PHP ও MySQL দিয়ে নির্ভরযোগ্য ওয়েব অ্যাপ্লিকেশন তৈরি করি।',
    'about_title_en' => 'Driven by craft, structured code, and continuous learning.',
    'about_title_bn' => 'নিখুঁত ডিজাইন, পরিচ্ছন্ন কোড এবং অবিরাম শেখার আগ্রহ।',
    'bio_en' => 'Hello! I am Marzia Rahman from Madaripur, Bangladesh.',
    'bio_bn' => 'আসসালামু আলাইকুম! আমি মারজিয়া রহমান, মাদারীপুর, বাংলাদেশ থেকে।',
];

$contact = $pdo->query('SELECT * FROM contact_settings WHERE id = 1 LIMIT 1')->fetch() ?: [
    'email' => 'marziarahman200465@gmail.com',
    'location_en' => 'Madaripur, Dhaka Division, Bangladesh',
    'location_bn' => 'মাদারীপুর, ঢাকা বিভাগ, বাংলাদেশ',
    'availability_en' => 'Available for freelance projects & collaborations',
    'availability_bn' => 'ফ্রিল্যান্স প্রজেক্ট ও কাজের জন্য প্রস্তুত',
    'github_url' => 'https://github.com/marziarahman',
    'linkedin_url' => 'https://linkedin.com/in/marziarahman',
    'facebook_url' => 'https://facebook.com',
];

$projects = $pdo->query('SELECT * FROM portfolio_projects ORDER BY id DESC')->fetchAll();

function renderMrLogoGlyphs(string $goldId): string {
    return '
      <path d="M92 128 C72 130 56 123 44 108 C35 96 34 78 36 58 C37 46 35 37 32 28" stroke="url(#' . $goldId . ')" stroke-width="2.6" stroke-linecap="round" fill="none"/>
      <path d="M32 45 C26 35 28 21 33 16 C37 23 37 36 32 45 Z" fill="url(#' . $goldId . ')"/>
      <path d="M36 62 C41 51 50 43 58 41 C54 51 46 59 36 62 Z" fill="url(#' . $goldId . ')"/>
      <path d="M34 76 C21 76 11 69 7 61 C18 61 28 67 34 76 Z" fill="url(#' . $goldId . ')"/>
      <path d="M42 96 C48 84 58 75 68 72 C65 84 54 94 42 96 Z" fill="url(#' . $goldId . ')"/>
      <path d="M46 112 C33 116 21 112 16 104 C27 102 39 105 46 112 Z" fill="url(#' . $goldId . ')"/>
      <path d="M90 10 H121 L121 12.6 C113 12.6 108 15 108 21 V119 C108 125 113 127.4 123 127.4 V130 H89 V127.4 C99 127.4 104.5 125 104.5 119 V21 C104.5 15 99 12.6 90 12.6 Z" fill="url(#' . $goldId . ')"/>
      <path d="M107 10 H122 L160.5 114 L199 10 H202.5 L158.5 129 H155.8 L107 15 Z" fill="url(#' . $goldId . ')"/>
      <path d="M192 10 H214 V127.4 H230 V130 H182 V127.4 C193 127.4 198.5 125 198.5 119 V18 C198.5 14 195 12.6 192 12.6 Z" fill="url(#' . $goldId . ')"/>
      <path d="M210 10 H247 C273 10 286 22 286 40 C286 58 272 70 247 70 H210 V66.8 H243 C259 66.8 269 57 269 40 C269 23 259 13.4 243 13.4 H210 Z" fill="url(#' . $goldId . ')"/>
      <path d="M233 68 H253 L294 123 C297 126.5 301 127.4 309 127.4 V130 H276 V127.4 C281 127.4 282 125.5 279 121.5 L238 69 Z" fill="url(#' . $goldId . ')"/>';
}

function renderMrCardSvg(int $width = 300): string {
    $height = (int)round($width * 0.6);
    return '
    <svg width="' . $width . '" height="' . $height . '" viewBox="0 0 420 252" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="MR Visiting Card Botanical Gold Logo">
      <defs>
        <radialGradient id="mrCardNavy" cx="50%" cy="42%" r="72%">
          <stop offset="0%" stop-color="#173157"/>
          <stop offset="55%" stop-color="#122541"/>
          <stop offset="100%" stop-color="#091629"/>
        </radialGradient>
        <linearGradient id="mrCardGold" x1="20" y1="10" x2="295" y2="132" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#FDECBE"/>
          <stop offset="28%" stop-color="#F2D396"/>
          <stop offset="58%" stop-color="#E9BC82"/>
          <stop offset="82%" stop-color="#D9A96D"/>
          <stop offset="100%" stop-color="#B1884E"/>
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="416" height="248" rx="18" fill="url(#mrCardNavy)" stroke="#D9A96D" stroke-opacity="0.7" stroke-width="1.5"/>
      <path d="M2 2 H132 L82 40 L2 104 Z" fill="#18345D" fill-opacity="0.7"/>
      <path d="M2 118 L86 52 L98 48 L150 2" stroke="url(#mrCardGold)" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M418 250 H288 L338 212 L418 148 Z" fill="#18345D" fill-opacity="0.7"/>
      <path d="M270 250 L322 204 L334 200 L418 134" stroke="url(#mrCardGold)" stroke-width="2.4" stroke-linecap="round"/>
      <g transform="translate(52, 42) scale(0.98)">' . renderMrLogoGlyphs('mrCardGold') . '</g>
      <line x1="128" y1="202" x2="196" y2="202" stroke="url(#mrCardGold)" stroke-width="1.1" stroke-opacity="0.8"/>
      <rect x="206.5" y="198.5" width="7" height="7" transform="rotate(45 210 202)" fill="url(#mrCardGold)"/>
      <line x1="224" y1="202" x2="292" y2="202" stroke="url(#mrCardGold)" stroke-width="1.1" stroke-opacity="0.8"/>
    </svg>';
}

function renderMrBadgeSvg(int $height = 34): string {
    $width = (int)round($height * 1.65);
    return '
    <svg width="' . $width . '" height="' . $height . '" viewBox="0 0 264 160" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="MR Botanical Gold Crest">
      <defs>
        <radialGradient id="mrBadgeNavy" cx="42%" cy="35%" r="80%">
          <stop offset="0%" stop-color="#173157"/>
          <stop offset="60%" stop-color="#122541"/>
          <stop offset="100%" stop-color="#091629"/>
        </radialGradient>
        <linearGradient id="mrBadgeGold" x1="20" y1="10" x2="295" y2="132" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#FDECBE"/>
          <stop offset="28%" stop-color="#F2D396"/>
          <stop offset="58%" stop-color="#E9BC82"/>
          <stop offset="82%" stop-color="#D9A96D"/>
          <stop offset="100%" stop-color="#B1884E"/>
        </linearGradient>
      </defs>
      <rect x="3" y="3" width="258" height="154" rx="24" fill="url(#mrBadgeNavy)" stroke="#D9A96D" stroke-opacity="0.75" stroke-width="2.4"/>
      <path d="M4 58 L58 4" stroke="url(#mrBadgeGold)" stroke-width="2.2" stroke-linecap="round" stroke-opacity="0.85"/>
      <path d="M206 156 L260 102" stroke="url(#mrBadgeGold)" stroke-width="2.2" stroke-linecap="round" stroke-opacity="0.85"/>
      <g transform="translate(18, 28) scale(0.73)">' . renderMrLogoGlyphs('mrBadgeGold') . '</g>
    </svg>';
}
?>
<!doctype html>
<html lang="en" data-bs-theme="dark">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Marzia Rahman — Web Developer Portfolio</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Noto+Sans+Bengali:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
  <link href="assets/css/style.css" rel="stylesheet">
</head>
<body class="bg-navy">
  <!-- 3D Visiting Card "MR" Monogram Intro Preloader -->
  <div id="preloader" aria-hidden="true">
    <div class="text-center mr-3d-stage px-3">
      <div class="mr-3d-emblem d-inline-block position-relative overflow-hidden">
        <?= renderMrCardSvg(300) ?>
        <div class="mr-shine-sweep"></div>
      </div>
      <div class="font-display fs-2 fw-bold mt-4 text-white"><?= htmlspecialchars($profile['name_en'], ENT_QUOTES, 'UTF-8') ?></div>
      <div class="small text-gold-bright mt-2">Web Developer &middot; Madaripur, Bangladesh</div>
      <div class="mr-progress-track"><div class="mr-progress-fill"></div></div>
    </div>
  </div>

  <!-- Sticky Midnight Navy Navigation Bar with Exact MR Crest -->
  <header class="sticky-top bg-navy-deep border-bottom border-navy">
    <nav class="navbar navbar-expand-lg navbar-dark container py-3">
      <a class="navbar-brand font-display d-flex align-items-center gap-2" href="#top">
        <?= renderMrBadgeSvg(34) ?>
        <span data-en="<?= htmlspecialchars($profile['name_en'], ENT_QUOTES, 'UTF-8') ?>"
              data-bn="<?= htmlspecialchars($profile['name_bn'], ENT_QUOTES, 'UTF-8') ?>">
          <?= htmlspecialchars($profile['name_en'], ENT_QUOTES, 'UTF-8') ?>
        </span>
      </a>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="mainNav">
        <ul class="navbar-nav mx-auto gap-lg-4">
          <li class="nav-item"><a class="nav-link" href="#about" data-en="About" data-bn="আমার সম্পর্কে">About</a></li>
          <li class="nav-item"><a class="nav-link" href="#skills" data-en="Skills" data-bn="দক্ষতা">Skills</a></li>
          <li class="nav-item"><a class="nav-link" href="#projects" data-en="Projects" data-bn="প্রজেক্ট">Projects</a></li>
          <li class="nav-item"><a class="nav-link" href="#contact" data-en="Contact" data-bn="যোগাযোগ">Contact</a></li>
          <li class="nav-item"><a class="nav-link" href="admin/login.php" data-en="Admin" data-bn="অ্যাডমিন">Admin</a></li>
        </ul>
        <button id="langToggleBtn" type="button" class="btn btn-gold btn-sm px-3 py-2">BN / বাংলা</button>
      </div>
    </nav>
  </header>

  <main id="top">
    <!-- Hero Section: Midnight Navy & Satin Gold Visiting Card Aesthetic -->
    <section class="py-5 py-lg-6 hero-navy-card border-bottom border-navy">
      <div class="container py-4">
        <div class="col-lg-10 reveal-up">
          <p class="small text-gold-bright fw-semibold mb-3"
             data-en="<?= htmlspecialchars($profile['role_kicker_en'], ENT_QUOTES, 'UTF-8') ?>"
             data-bn="<?= htmlspecialchars($profile['role_kicker_bn'], ENT_QUOTES, 'UTF-8') ?>">
            <?= htmlspecialchars($profile['role_kicker_en'], ENT_QUOTES, 'UTF-8') ?>
          </p>
          <h1 class="hero-brand-name font-display mb-3"
              data-en="<?= htmlspecialchars($profile['name_en'], ENT_QUOTES, 'UTF-8') ?>"
              data-bn="<?= htmlspecialchars($profile['name_bn'], ENT_QUOTES, 'UTF-8') ?>">
            <?= htmlspecialchars($profile['name_en'], ENT_QUOTES, 'UTF-8') ?>
          </h1>
          <div class="gold-diamond-rule mb-3">
            <span class="rule-line"></span>
            <span class="rule-diamond"></span>
            <span class="rule-line right"></span>
          </div>
          <p class="h4 font-display mb-3 text-gold-bright"
             data-en="<?= htmlspecialchars($profile['hero_headline_en'], ENT_QUOTES, 'UTF-8') ?>"
             data-bn="<?= htmlspecialchars($profile['hero_headline_bn'], ENT_QUOTES, 'UTF-8') ?>">
            <?= htmlspecialchars($profile['hero_headline_en'], ENT_QUOTES, 'UTF-8') ?>
          </p>
          <p class="lead text-muted mb-4" style="max-width: 42rem;"
             data-en="<?= htmlspecialchars($profile['hero_lead_en'], ENT_QUOTES, 'UTF-8') ?>"
             data-bn="<?= htmlspecialchars($profile['hero_lead_bn'], ENT_QUOTES, 'UTF-8') ?>">
            <?= htmlspecialchars($profile['hero_lead_en'], ENT_QUOTES, 'UTF-8') ?>
          </p>
          <div class="d-flex flex-wrap gap-3">
            <a href="#projects" class="btn btn-gold px-4 py-2" data-en="Explore Projects" data-bn="প্রজেক্ট দেখুন">Explore Projects</a>
            <a href="#contact" class="btn btn-outline-gold px-4 py-2" data-en="Contact Me" data-bn="যোগাযোগ করুন">Contact Me</a>
          </div>
        </div>
      </div>
    </section>

    <!-- About Section: Crisp Porcelain White Canvas -->
    <section id="about" class="py-5 bg-porcelain border-bottom border-porcelain">
      <div class="container py-4 reveal-up">
        <p class="small text-gold-dark fw-bold mb-2" data-en="About Me" data-bn="আমার সম্পর্কে">About Me</p>
        <h2 class="h2 font-display mb-4"
            data-en="<?= htmlspecialchars($profile['about_title_en'], ENT_QUOTES, 'UTF-8') ?>"
            data-bn="<?= htmlspecialchars($profile['about_title_bn'], ENT_QUOTES, 'UTF-8') ?>">
          <?= htmlspecialchars($profile['about_title_en'], ENT_QUOTES, 'UTF-8') ?>
        </h2>
        <div class="row g-4">
          <div class="col-lg-8">
            <p class="text-muted lh-lg mb-0"
               data-en="<?= htmlspecialchars($profile['bio_en'], ENT_QUOTES, 'UTF-8') ?>"
               data-bn="<?= htmlspecialchars($profile['bio_bn'], ENT_QUOTES, 'UTF-8') ?>">
              <?= nl2br(htmlspecialchars($profile['bio_en'], ENT_QUOTES, 'UTF-8')) ?>
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Skills Section: Royal Midnight Navy -->
    <section id="skills" class="py-5 bg-navy-surface border-bottom border-navy">
      <div class="container py-4 reveal-up">
        <p class="small text-gold-bright fw-semibold mb-2" data-en="Technical Capabilities" data-bn="প্রযুক্তিগত দক্ষতা">Technical Capabilities</p>
        <h2 class="h2 font-display mb-4 text-white" data-en="Core Technologies" data-bn="মূল প্রযুক্তি">Core Technologies</h2>
        <div class="row g-3">
          <?php
          $skills = [
              ['HTML5', 'Semantic Markup & Accessibility', 'সিমান্টিক মার্কআপ ও অ্যাক্সেসিবিলিটি'],
              ['CSS3', 'Responsive Flexbox & Grid Systems', 'রেসপন্সিভ ফ্লেক্সবক্স ও গ্রিড'],
              ['Bootstrap 5', 'Rapid UI Layouts & Components', 'দ্রুত UI লেআউট ও কম্পোনেন্ট'],
              ['JavaScript', 'ES6+, DOM & Fetch API', 'ES6+, DOM ও Fetch API'],
              ['PHP 8', 'PDO, Sessions & Password Hashing', 'PDO, সেশন ও পাসওয়ার্ড হ্যাশিং'],
              ['MySQL', 'Relational Tables & Queries', 'রিলেশনাল টেবিল ও কোয়েরি'],
          ];
          foreach ($skills as $skill): ?>
            <div class="col-md-6 col-lg-4">
              <div class="navy-card p-4 h-100">
                <h3 class="h5 font-display mb-1 text-gold-bright"><?= htmlspecialchars($skill[0], ENT_QUOTES, 'UTF-8') ?></h3>
                <p class="small text-muted mb-0"
                   data-en="<?= htmlspecialchars($skill[1], ENT_QUOTES, 'UTF-8') ?>"
                   data-bn="<?= htmlspecialchars($skill[2], ENT_QUOTES, 'UTF-8') ?>">
                  <?= htmlspecialchars($skill[1], ENT_QUOTES, 'UTF-8') ?>
                </p>
              </div>
            </div>
          <?php endforeach; ?>
        </div>
      </div>
    </section>

    <!-- Projects Showcase: Porcelain White Canvas (Loaded from MySQL) -->
    <section id="projects" class="py-5 bg-porcelain border-bottom border-porcelain">
      <div class="container py-4 reveal-up">
        <p class="small text-gold-dark fw-bold mb-2" data-en="Projects Showcase" data-bn="প্রজেক্টসমূহ">Projects Showcase</p>
        <h2 class="h2 font-display mb-4" data-en="Selected Full-Stack Builds" data-bn="নির্বাচিত প্রজেক্ট">Selected Full-Stack Builds</h2>
        <div class="row g-4">
          <?php foreach ($projects as $proj): ?>
            <div class="col-md-6">
              <article class="porcelain-card p-4 h-100 d-flex flex-column justify-content-between">
                <div>
                  <div class="small text-gold-dark fw-semibold mb-2">
                    <?= htmlspecialchars($proj['category'], ENT_QUOTES, 'UTF-8') ?> &middot; <?= htmlspecialchars($proj['project_year'], ENT_QUOTES, 'UTF-8') ?>
                  </div>
                  <h3 class="h5 font-display mb-2"
                      data-en="<?= htmlspecialchars($proj['title_en'], ENT_QUOTES, 'UTF-8') ?>"
                      data-bn="<?= htmlspecialchars($proj['title_bn'], ENT_QUOTES, 'UTF-8') ?>">
                    <?= htmlspecialchars($proj['title_en'], ENT_QUOTES, 'UTF-8') ?>
                  </h3>
                  <p class="small text-muted mb-3"
                     data-en="<?= htmlspecialchars($proj['summary_en'], ENT_QUOTES, 'UTF-8') ?>"
                     data-bn="<?= htmlspecialchars($proj['summary_bn'], ENT_QUOTES, 'UTF-8') ?>">
                    <?= htmlspecialchars($proj['summary_en'], ENT_QUOTES, 'UTF-8') ?>
                  </p>
                </div>
                <div class="pt-3 border-top border-porcelain d-flex justify-content-between align-items-center">
                  <span class="small text-muted"><?= htmlspecialchars($proj['tech_stack'], ENT_QUOTES, 'UTF-8') ?></span>
                  <a href="<?= htmlspecialchars($proj['github_url'], ENT_QUOTES, 'UTF-8') ?>" target="_blank" rel="noopener noreferrer" class="small text-gold-dark text-decoration-none fw-bold">GitHub &rarr;</a>
                </div>
              </article>
            </div>
          <?php endforeach; ?>
        </div>
      </div>
    </section>

    <!-- Contact Section: Midnight Navy -->
    <section id="contact" class="py-5 bg-navy">
      <div class="container py-4 reveal-up">
        <div class="row g-5">
          <div class="col-lg-5">
            <p class="small text-gold-bright fw-semibold mb-2" data-en="Get in Touch" data-bn="যোগাযোগ করুন">Get in Touch</p>
            <h2 class="h2 font-display mb-3 text-white" data-en="Direct Contact & Socials" data-bn="সরাসরি যোগাযোগ">Direct Contact &amp; Socials</h2>
            <p class="text-muted small mb-4"
               data-en="<?= htmlspecialchars($contact['location_en'], ENT_QUOTES, 'UTF-8') ?> · <?= htmlspecialchars($contact['availability_en'], ENT_QUOTES, 'UTF-8') ?>"
               data-bn="<?= htmlspecialchars($contact['location_bn'], ENT_QUOTES, 'UTF-8') ?> · <?= htmlspecialchars($contact['availability_bn'], ENT_QUOTES, 'UTF-8') ?>">
              <?= htmlspecialchars($contact['location_en'], ENT_QUOTES, 'UTF-8') ?> &middot; <?= htmlspecialchars($contact['availability_en'], ENT_QUOTES, 'UTF-8') ?>
            </p>
            <div class="d-flex flex-column gap-2 small">
              <a href="mailto:<?= htmlspecialchars($contact['email'], ENT_QUOTES, 'UTF-8') ?>" class="text-decoration-none text-gold-bright fw-medium">
                <?= htmlspecialchars($contact['email'], ENT_QUOTES, 'UTF-8') ?>
              </a>
              <a href="<?= htmlspecialchars($contact['github_url'], ENT_QUOTES, 'UTF-8') ?>" target="_blank" rel="noopener noreferrer" class="text-decoration-none text-gold-bright">GitHub Profile</a>
              <a href="<?= htmlspecialchars($contact['linkedin_url'], ENT_QUOTES, 'UTF-8') ?>" target="_blank" rel="noopener noreferrer" class="text-decoration-none text-gold-bright">LinkedIn Profile</a>
              <a href="<?= htmlspecialchars($contact['facebook_url'], ENT_QUOTES, 'UTF-8') ?>" target="_blank" rel="noopener noreferrer" class="text-decoration-none text-gold-bright">Facebook Profile</a>
            </div>
          </div>
          <div class="col-lg-7">
            <div class="navy-card p-4 p-md-5">
              <h3 class="h4 font-display mb-3 text-white" data-en="Send a Message" data-bn="বার্তা পাঠান">Send a Message</h3>
              <form id="contactForm" novalidate>
                <div class="row g-3">
                  <div class="col-md-6">
                    <label class="form-label small fw-semibold" data-en="Name" data-bn="নাম">Name</label>
                    <input type="text" name="name" class="form-control" required>
                  </div>
                  <div class="col-md-6">
                    <label class="form-label small fw-semibold" data-en="Email" data-bn="ইমেইল">Email</label>
                    <input type="email" name="email" class="form-control" required>
                  </div>
                  <div class="col-12">
                    <label class="form-label small fw-semibold" data-en="Subject" data-bn="বিষয়">Subject</label>
                    <input type="text" name="subject" class="form-control" required>
                  </div>
                  <div class="col-12">
                    <label class="form-label small fw-semibold" data-en="Message" data-bn="বার্তা">Message</label>
                    <textarea name="message" rows="4" class="form-control" required></textarea>
                  </div>
                </div>
                <button id="submitContactBtn" type="submit" class="btn btn-gold px-4 py-2 mt-3" data-en="Send Message" data-bn="বার্তা পাঠান">Send Message</button>
                <div id="formAlert" class="d-none" role="status"></div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>

  <footer class="bg-navy-deep border-top border-navy py-4">
    <div class="container d-flex flex-wrap justify-content-between align-items-center gap-2 small text-muted">
      <div class="d-flex align-items-center gap-2">
        <?= renderMrBadgeSvg(26) ?>
        <span>&copy; 2026 <?= htmlspecialchars($profile['name_en'], ENT_QUOTES, 'UTF-8') ?> &middot; Madaripur, Bangladesh</span>
      </div>
      <a href="admin/login.php" class="text-gold-bright text-decoration-none fw-semibold" data-en="Admin Panel" data-bn="অ্যাডমিন প্যানেল">Admin Panel</a>
    </div>
  </footer>

  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
  <script src="assets/js/main.js"></script>
</body>
</html>
