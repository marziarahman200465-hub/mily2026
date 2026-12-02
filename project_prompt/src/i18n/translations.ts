import type { Language } from '../types/portfolio';

export interface TranslationContent {
  nav: {
    about: string;
    skills: string;
    projects: string;
    contact: string;
    admin: string;
  };
  preloader: {
    subtitle: string;
  };
  hero: {
    primaryCta: string;
    secondaryCta: string;
    metrics: Array<{ value: string; label: string }>;
  };
  marquee: string;
  about: {
    kicker: string;
    highlights: Array<{ number: string; title: string; detail: string }>;
  };
  skills: {
    kicker: string;
    title: string;
    subtitle: string;
    items: Array<{
      index: string;
      name: string;
      category: string;
      level: string;
      description: string;
    }>;
    workflowTitle: string;
    workflowItems: string[];
  };
  projects: {
    kicker: string;
    title: string;
    subtitle: string;
    filters: {
      all: string;
      fullStack: string;
      frontend: string;
      phpMysql: string;
    };
    viewDetails: string;
    liveDemo: string;
    sourceCode: string;
    closeModal: string;
    architectureLabel: string;
    stackLabel: string;
    emptyState: string;
  };
  contact: {
    kicker: string;
    title: string;
    subtitle: string;
    directTitle: string;
    locationLabel: string;
    emailLabel: string;
    availabilityLabel: string;
    quickEmailBtn: string;
    quickWhatsappBtn: string;
    socialsTitle: string;
    formTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailFieldLabel: string;
    emailPlaceholder: string;
    subjectLabel: string;
    subjectPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitBtn: string;
    submittingBtn: string;
    successTitle: string;
    successBody: string;
    errorGeneric: string;
    validationRequired: string;
    validationEmail: string;
  };
  footer: {
    tagline: string;
    copyright: string;
    adminLink: string;
  };
  admin: {
    title: string;
    subtitle: string;
    close: string;
    signOut: string;
    setupTitle: string;
    setupDesc: string;
    usernameLabel: string;
    passwordLabel: string;
    confirmPasswordLabel: string;
    setupBtn: string;
    loginTitle: string;
    loginDesc: string;
    loginBtn: string;
    tabs: {
      profile: string;
      projects: string;
      contact: string;
      xampp: string;
    };
    profileAdmin: {
      heading: string;
      description: string;
      nameEnLabel: string;
      nameBnLabel: string;
      roleEnLabel: string;
      roleBnLabel: string;
      headlineEnLabel: string;
      headlineBnLabel: string;
      leadEnLabel: string;
      leadBnLabel: string;
      aboutTitleEnLabel: string;
      aboutTitleBnLabel: string;
      bioEnLabel: string;
      bioBnLabel: string;
      bioHint: string;
      saveBtn: string;
      savedMsg: string;
    };
    contactAdmin: {
      infoHeading: string;
      infoDesc: string;
      emailLabel: string;
      locationEnLabel: string;
      locationBnLabel: string;
      availabilityEnLabel: string;
      availabilityBnLabel: string;
      githubLabel: string;
      linkedinLabel: string;
      facebookLabel: string;
      whatsappLabel: string;
      saveInfoBtn: string;
      infoSavedMsg: string;
      messagesHeading: string;
    };
    messages: {
      totalLabel: string;
      unreadLabel: string;
      filterAll: string;
      filterUnread: string;
      empty: string;
      markRead: string;
      markUnread: string;
      deleteBtn: string;
      statusRead: string;
      statusUnread: string;
    };
    projectsAdmin: {
      addTitle: string;
      editTitle: string;
      titleEnLabel: string;
      titleBnLabel: string;
      categoryLabel: string;
      yearLabel: string;
      techLabel: string;
      summaryEnLabel: string;
      summaryBnLabel: string;
      detailsEnLabel: string;
      detailsBnLabel: string;
      imageLabel: string;
      liveUrlLabel: string;
      githubUrlLabel: string;
      saveBtn: string;
      updateBtn: string;
      cancelEdit: string;
      editBtn: string;
      deleteBtn: string;
    };
    xamppGuide: {
      heading: string;
      description: string;
      copyBtn: string;
      copiedBtn: string;
    };
  };
}

export const translations: Record<Language, TranslationContent> = {
  en: {
    nav: {
      about: 'About',
      skills: 'Skills',
      projects: 'Projects',
      contact: 'Contact',
      admin: 'Admin',
    },
    preloader: {
      subtitle: 'Web Developer · Madaripur, Bangladesh',
    },
    hero: {
      primaryCta: 'Explore Projects',
      secondaryCta: 'Contact Me',
      metrics: [
        { value: 'Madaripur', label: 'Based in Bangladesh' },
        { value: '06', label: 'Core Web Technologies' },
        { value: 'PHP 8 & MySQL', label: 'Server & Database Stack' },
        { value: 'Open', label: 'Freelance Availability' },
      ],
    },
    marquee:
      'selected works · html5 & css3 · bootstrap 5 · javascript · php 8 · mysql database · responsive design · ',
    about: {
      kicker: 'About Me',
      highlights: [
        {
          number: '01.',
          title: 'Design-Minded Frontend',
          detail:
            'Accessible, responsive layouts built with semantic HTML5, modern CSS3, Bootstrap 5, and smooth JavaScript interactions.',
        },
        {
          number: '02.',
          title: 'Reliable PHP & MySQL Backend',
          detail:
            'Clean database schemas, prepared PDO statements, session authentication, and structured form processing.',
        },
        {
          number: '03.',
          title: 'Freelance & Growth Mindset',
          detail:
            'Committed to clear communication, timely delivery, and continuous learning from Madaripur to clients worldwide.',
        },
      ],
    },
    skills: {
      kicker: 'Technical Capabilities',
      title: 'Core technologies I build with every day.',
      subtitle:
        'A balanced toolkit spanning responsive frontend architecture, interactive scripting, and relational database engineering.',
      items: [
        {
          index: '01',
          name: 'HTML5 & Semantic Structure',
          category: 'Frontend Foundation',
          level: '95%',
          description:
            'Accessible document outlines, clean SEO metadata, structured forms, and standards-compliant markup.',
        },
        {
          index: '02',
          name: 'CSS3 & Responsive Systems',
          category: 'Visual Styling',
          level: '92%',
          description:
            'Flexbox, CSS Grid, custom design variables, subtle keyframe transitions, and mobile-first media queries.',
        },
        {
          index: '03',
          name: 'Bootstrap 5 Framework',
          category: 'Rapid UI Grid',
          level: '90%',
          description:
            'Responsive 12-column grids, accessible modals, navigation bars, and customized utility themes.',
        },
        {
          index: '04',
          name: 'JavaScript (ES6+)',
          category: 'Client Interactivity',
          level: '86%',
          description:
            'DOM manipulation, Fetch API requests, client-side form validation, and bilingual UI state management.',
        },
        {
          index: '05',
          name: 'PHP 8 (PDO & Sessions)',
          category: 'Server Engineering',
          level: '85%',
          description:
            'Server-side validation, prepared SQL queries, password hashing, session-based admin authentication, and REST endpoints.',
        },
        {
          index: '06',
          name: 'MySQL Relational Database',
          category: 'Data Persistence',
          level: '84%',
          description:
            'Normalized table design, foreign keys, CRUD operations, indexing, and clean phpMyAdmin / XAMPP workflows.',
        },
      ],
      workflowTitle: 'Development Environment & Workflow',
      workflowItems: [
        'VS Code',
        'XAMPP (Apache & MariaDB)',
        'phpMyAdmin',
        'Git & GitHub',
        'Responsive Testing',
        'Prepared Statements',
      ],
    },
    projects: {
      kicker: 'Projects Showcase',
      title: 'Selected web applications & full-stack builds.',
      subtitle:
        'Each project reflects practical problem-solving, clean Bootstrap and CSS interfaces, and structured PHP & MySQL data handling.',
      filters: {
        all: 'All Projects',
        fullStack: 'Full-Stack',
        frontend: 'Frontend',
        phpMysql: 'PHP & MySQL',
      },
      viewDetails: 'View Case Study',
      liveDemo: 'Live Preview',
      sourceCode: 'GitHub Repository',
      closeModal: 'Close',
      architectureLabel: 'Architecture & Implementation',
      stackLabel: 'Technologies Used',
      emptyState: 'No projects match this filter yet.',
    },
    contact: {
      kicker: 'Get in Touch',
      title: 'Let us build something thoughtful together.',
      subtitle:
        'Available for freelance web development, full-stack PHP & MySQL builds, and collaborative projects in Bangladesh and beyond.',
      directTitle: 'Direct Contact & Profiles',
      locationLabel: 'Location',
      emailLabel: 'Email Address',
      availabilityLabel: 'Availability',
      quickEmailBtn: 'Send Direct Email',
      quickWhatsappBtn: 'Quick Message',
      socialsTitle: 'Social & Developer Links',
      formTitle: 'Send a Message',
      nameLabel: 'Full Name',
      namePlaceholder: 'Your name',
      emailFieldLabel: 'Email Address',
      emailPlaceholder: 'you@example.com',
      subjectLabel: 'Subject',
      subjectPlaceholder: 'Project inquiry, freelance collaboration, etc.',
      messageLabel: 'Message',
      messagePlaceholder: 'Tell me about your project timeline, requirements, or question...',
      submitBtn: 'Send Message',
      submittingBtn: 'Sending...',
      successTitle: 'Message Saved Successfully',
      successBody:
        'Thank you for reaching out! Your message has been recorded in the database and will be reviewed shortly.',
      errorGeneric: 'Could not send your message right now. Please try again.',
      validationRequired: 'Please complete all required fields before submitting.',
      validationEmail: 'Please enter a valid email address.',
    },
    footer: {
      tagline: 'Crafted with care in Madaripur, Bangladesh.',
      copyright: '© 2026 Marzia Rahman. All rights reserved.',
      adminLink: 'Admin Panel',
    },
    admin: {
      title: 'Portfolio Admin Panel',
      subtitle: 'Manage profile info, projects, contact links, incoming messages, and XAMPP PHP/MySQL files.',
      close: 'Close',
      signOut: 'Sign Out',
      setupTitle: 'First-Time Admin Setup',
      setupDesc:
        'Create your secure admin password below. It is hashed on the server and locks setup immediately.',
      usernameLabel: 'Admin Username',
      passwordLabel: 'Password (min 8 characters)',
      confirmPasswordLabel: 'Confirm Password',
      setupBtn: 'Create Admin Account',
      loginTitle: 'Admin Sign In',
      loginDesc: 'Sign in with your administrator credentials to manage your portfolio.',
      loginBtn: 'Sign In',
      tabs: {
        profile: 'Profile / About Info',
        projects: 'Projects Manager',
        contact: 'Contact Info & Messages',
        xampp: 'XAMPP PHP & MySQL Files',
      },
      profileAdmin: {
        heading: 'Profile & About Biography',
        description: 'Update your displayed name, developer role, hero headline, and bilingual About Me paragraphs.',
        nameEnLabel: 'Display Name (English)',
        nameBnLabel: 'Display Name (Bangla)',
        roleEnLabel: 'Location & Role Kicker (English)',
        roleBnLabel: 'Location & Role Kicker (Bangla)',
        headlineEnLabel: 'Hero Headline (English)',
        headlineBnLabel: 'Hero Headline (Bangla)',
        leadEnLabel: 'Hero Lead Bio (English)',
        leadBnLabel: 'Hero Lead Bio (Bangla)',
        aboutTitleEnLabel: 'About Section Title (English)',
        aboutTitleBnLabel: 'About Section Title (Bangla)',
        bioEnLabel: 'About Paragraphs (English)',
        bioBnLabel: 'About Paragraphs (Bangla)',
        bioHint: 'Separate paragraphs with a blank line.',
        saveBtn: 'Save Profile Info',
        savedMsg: 'Profile and About info updated live.',
      },
      contactAdmin: {
        infoHeading: 'Contact Details & Social Links',
        infoDesc: 'Update your public email, location, availability, and social profile URLs.',
        emailLabel: 'Public Email',
        locationEnLabel: 'Location (English)',
        locationBnLabel: 'Location (Bangla)',
        availabilityEnLabel: 'Availability (English)',
        availabilityBnLabel: 'Availability (Bangla)',
        githubLabel: 'GitHub URL',
        linkedinLabel: 'LinkedIn URL',
        facebookLabel: 'Facebook URL',
        whatsappLabel: 'Quick Contact / WhatsApp URL',
        saveInfoBtn: 'Save Contact Info',
        infoSavedMsg: 'Contact links and details updated live.',
        messagesHeading: 'Incoming Contact Messages',
      },
      messages: {
        totalLabel: 'Total Messages',
        unreadLabel: 'Unread',
        filterAll: 'All',
        filterUnread: 'Unread Only',
        empty: 'No contact messages have been submitted yet.',
        markRead: 'Mark Read',
        markUnread: 'Mark Unread',
        deleteBtn: 'Delete',
        statusRead: 'Read',
        statusUnread: 'Unread',
      },
      projectsAdmin: {
        addTitle: 'Add New Portfolio Project',
        editTitle: 'Edit Portfolio Project',
        titleEnLabel: 'Title (English)',
        titleBnLabel: 'Title (Bangla)',
        categoryLabel: 'Category',
        yearLabel: 'Year',
        techLabel: 'Tech Stack (comma separated)',
        summaryEnLabel: 'Short Summary (English)',
        summaryBnLabel: 'Short Summary (Bangla)',
        detailsEnLabel: 'Architecture Notes (English)',
        detailsBnLabel: 'Architecture Notes (Bangla)',
        imageLabel: 'Preview Image Path',
        liveUrlLabel: 'Live Preview URL',
        githubUrlLabel: 'GitHub Repository URL',
        saveBtn: 'Add Project',
        updateBtn: 'Save Changes',
        cancelEdit: 'Cancel Edit',
        editBtn: 'Edit',
        deleteBtn: 'Delete',
      },
      xamppGuide: {
        heading: 'Ready-to-Run XAMPP (HTML, Bootstrap, JS, PHP & MySQL) Code',
        description:
          'Copy these files directly into C:\\xampp\\htdocs\\marzia-portfolio\\ and import database.sql in phpMyAdmin.',
        copyBtn: 'Copy File',
        copiedBtn: 'Copied',
      },
    },
  },
  bn: {
    nav: {
      about: 'আমার সম্পর্কে',
      skills: 'দক্ষতা',
      projects: 'প্রজেক্ট',
      contact: 'যোগাযোগ',
      admin: 'অ্যাডমিন',
    },
    preloader: {
      subtitle: 'ওয়েব ডেভেলপার · মাদারীপুর, বাংলাদেশ',
    },
    hero: {
      primaryCta: 'প্রজেক্ট দেখুন',
      secondaryCta: 'যোগাযোগ করুন',
      metrics: [
        { value: 'মাদারীপুর', label: 'বাংলাদেশ থেকে কাজ করছি' },
        { value: '০৬', label: 'মূল ওয়েব প্রযুক্তি' },
        { value: 'PHP 8 ও MySQL', label: 'সার্ভার ও ডাটাবেজ স্ট্যাক' },
        { value: 'উন্মুক্ত', label: 'ফ্রিল্যান্সিংয়ের জন্য প্রস্তুত' },
      ],
    },
    marquee:
      'নির্বাচিত প্রজেক্ট · html5 ও css3 · bootstrap 5 · javascript · php 8 · mysql ডাটাবেজ · রেসপন্সিভ ডিজাইন · ',
    about: {
      kicker: 'আমার সম্পর্কে',
      highlights: [
        {
          number: '০১.',
          title: 'ডিজাইন-সচেতন ফ্রন্টএন্ড',
          detail:
            'সিমান্টিক HTML5, আধুনিক CSS3, Bootstrap 5 এবং মসৃণ JavaScript ইন্টারঅ্যাকশনের মাধ্যমে সব ডিভাইসের উপযোগী লেআউট।',
        },
        {
          number: '০২.',
          title: 'নিরাপদ PHP ও MySQL ব্যাকএন্ড',
          detail:
            'সুসংগঠিত ডাটাবেজ স্কিমা, PDO প্রিপেয়ার্ড স্টেটমেন্ট, সেশন অথেনটিকেশন এবং ফর্ম ডাটা সংরক্ষণ।',
        },
        {
          number: '০৩.',
          title: 'ফ্রিল্যান্সিং ও শেখার মানসিকতা',
          detail:
            'স্পষ্ট যোগাযোগ, সময়মতো কাজ সম্পন্ন করা এবং মাদারীপুর থেকে দেশ-বিদেশের প্রজেক্টে পেশাদার সেবা প্রদান।',
        },
      ],
    },
    skills: {
      kicker: 'প্রযুক্তিগত দক্ষতা',
      title: 'যেসব প্রযুক্তি দিয়ে আমি নিয়মিত কাজ করি।',
      subtitle:
        'রেসপন্সিভ ফ্রন্টএন্ড আর্কিটেকচার, ইন্টারঅ্যাক্টিভ স্ক্রিপ্টিং এবং রিলেশনাল ডাটাবেজ ইঞ্জিনিয়ারিংয়ের সমন্বিত দক্ষতা।',
      items: [
        {
          index: '০১',
          name: 'HTML5 ও সিমান্টিক স্ট্রাকচার',
          category: 'ফ্রন্টএন্ড ভিত্তি',
          level: '৯৫%',
          description: 'অ্যাক্সেসিবল ডকুমেন্ট কাঠামো, SEO মেটাডাটা, পরিচ্ছন্ন ফর্ম এবং স্ট্যান্ডার্ড মার্কআপ।',
        },
        {
          index: '০২',
          name: 'CSS3 ও রেসপন্সিভ ডিজাইন',
          category: 'ভিজ্যুয়াল স্টাইলিং',
          level: '৯২%',
          description: 'ফ্লেক্সবক্স, সিএসএস গ্রিড, কাস্টম ভেরিয়েবল, মসৃণ অ্যানিমেশন এবং মোবাইল-ফার্স্ট মিডিয়া কোয়েরি।',
        },
        {
          index: '০৩',
          name: 'Bootstrap 5 ফ্রেমওয়ার্ক',
          category: 'দ্রুত UI গ্রিড',
          level: '৯০%',
          description: 'রেসপন্সিভ ১২-কলাম গ্রিড, মডাল, ন্যাভিগেশন বার এবং কাস্টমাইজড ইউটিলিটি থিম।',
        },
        {
          index: '০৪',
          name: 'JavaScript (ES6+)',
          category: 'ক্লায়েন্ট ইন্টারঅ্যাক্টিভিটি',
          level: '৮৬%',
          description: 'DOM ম্যানিপুলেশন, Fetch API রিকোয়েস্ট, ফর্ম ভ্যালিডেশন এবং দ্বিভাষিক (বাংলা/ইংরেজি) স্টেট ম্যানেজমেন্ট।',
        },
        {
          index: '০৫',
          name: 'PHP 8 (PDO ও সেশন)',
          category: 'সার্ভার ইঞ্জিনিয়ারিং',
          level: '৮৫%',
          description: 'সার্ভার-সাইড ভ্যালিডেশন, প্রিপেয়ার্ড SQL কোয়েরি, পাসওয়ার্ড হ্যাশিং এবং সেশনভিত্তিক অ্যাডমিন লগইন।',
        },
        {
          index: '০৬',
          name: 'MySQL রিলেশনাল ডাটাবেজ',
          category: 'ডাটা সংরক্ষণ',
          level: '৮৪%',
          description: 'নরমালাইজড টেবিল ডিজাইন, CRUD অপারেশন, এবং XAMPP ও phpMyAdmin-এর মাধ্যমে সুশৃঙ্খল ডাটা ব্যবস্থাপনা।',
        },
      ],
      workflowTitle: 'ডেভেলপমেন্ট টুলস ও ওয়ার্কফ্লো',
      workflowItems: [
        'VS Code',
        'XAMPP (Apache ও MariaDB)',
        'phpMyAdmin',
        'Git ও GitHub',
        'রেসপন্সিভ টেস্টিং',
        'প্রিপেয়ার্ড স্টেটমেন্ট',
      ],
    },
    projects: {
      kicker: 'প্রজেক্টসমূহ',
      title: 'নির্বাচিত ওয়েব অ্যাপ্লিকেশন ও ফুল-স্ট্যাক কাজ।',
      subtitle:
        'প্রতিটি প্রজেক্টে রয়েছে বাস্তবসম্মত সমাধান, Bootstrap ও CSS-ভিত্তিক পরিচ্ছন্ন ইন্টারফেস এবং PHP ও MySQL ব্যাকএন্ড।',
      filters: {
        all: 'সব প্রজেক্ট',
        fullStack: 'ফুল-স্ট্যাক',
        frontend: 'ফ্রন্টএন্ড',
        phpMysql: 'PHP ও MySQL',
      },
      viewDetails: 'বিস্তারিত দেখুন',
      liveDemo: 'লাইভ প্রিভিউ',
      sourceCode: 'GitHub সোর্স কোড',
      closeModal: 'বন্ধ করুন',
      architectureLabel: 'আর্কিটেকচার ও বাস্তবায়ন',
      stackLabel: 'ব্যবহৃত প্রযুক্তি',
      emptyState: 'এই ক্যাটাগরিতে এখনো কোনো প্রজেক্ট নেই।',
    },
    contact: {
      kicker: 'যোগাযোগ করুন',
      title: 'চলুন একসাথে সুন্দর কিছু তৈরি করি।',
      subtitle:
        'ফ্রিল্যান্স ওয়েব ডেভেলপমেন্ট, PHP ও MySQL প্রজেক্ট এবং যেকোনো ওয়েব পরামর্শের জন্য বাংলাদেশ ও আন্তর্জাতিক ক্লায়েন্টদের জন্য উন্মুক্ত।',
      directTitle: 'সরাসরি যোগাযোগ ও প্রোফাইল',
      locationLabel: 'অবস্থান',
      emailLabel: 'ইমেইল ঠিকানা',
      availabilityLabel: 'বর্তমান অবস্থা',
      quickEmailBtn: 'সরাসরি ইমেইল করুন',
      quickWhatsappBtn: 'দ্রুত বার্তা পাঠান',
      socialsTitle: 'সোশ্যাল ও ডেভেলপার লিংক',
      formTitle: 'বার্তা পাঠান',
      nameLabel: 'আপনার নাম',
      namePlaceholder: 'সম্পূর্ণ নাম লিখুন',
      emailFieldLabel: 'ইমেইল ঠিকানা',
      emailPlaceholder: 'you@example.com',
      subjectLabel: 'বিষয়',
      subjectPlaceholder: 'প্রজেক্টের ধরন বা কাজের বিষয় লিখুন',
      messageLabel: 'বিস্তারিত বার্তা',
      messagePlaceholder: 'আপনার প্রজেক্টের চাহিদা, সময়সীমা বা প্রশ্ন সম্পর্কে লিখুন...',
      submitBtn: 'বার্তা পাঠান',
      submittingBtn: 'পাঠানো হচ্ছে...',
      successTitle: 'বার্তা সফলভাবে সংরক্ষিত হয়েছে',
      successBody:
        'যোগাযোগ করার জন্য ধন্যবাদ! আপনার বার্তাটি ডাটাবেজে সংরক্ষিত হয়েছে এবং শীঘ্রই উত্তর দেওয়া হবে।',
      errorGeneric: 'এই মুহূর্তে বার্তা পাঠানো যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন।',
      validationRequired: 'অনুগ্রহ করে সব প্রয়োজনীয় ঘর পূরণ করুন।',
      validationEmail: 'অনুগ্রহ করে একটি সঠিক ইমেইল ঠিকানা দিন।',
    },
    footer: {
      tagline: 'মাদারীপুর, বাংলাদেশ থেকে যত্নসহকারে নির্মিত।',
      copyright: '© ২০২৬ মারজিয়া রহমান। সর্বস্বত্ব সংরক্ষিত।',
      adminLink: 'অ্যাডমিন প্যানেল',
    },
    admin: {
      title: 'পোর্টফোলিও অ্যাডমিন প্যানেল',
      subtitle: 'প্রোফাইল, প্রজেক্ট, যোগাযোগের তথ্য, বার্তা এবং XAMPP PHP/MySQL কোড পরিচালনা করুন।',
      close: 'বন্ধ করুন',
      signOut: 'লগআউট',
      setupTitle: 'প্রথমবার অ্যাডমিন সেটআপ',
      setupDesc: 'আপনার নিরাপদ অ্যাডমিন পাসওয়ার্ড সেট করুন। এটি সার্ভারে হ্যাশ করে সংরক্ষণ করা হবে।',
      usernameLabel: 'অ্যাডমিন ইউজারনেম',
      passwordLabel: 'পাসওয়ার্ড (কমপক্ষে ৮ অক্ষর)',
      confirmPasswordLabel: 'পাসওয়ার্ড নিশ্চিত করুন',
      setupBtn: 'অ্যাডমিন অ্যাকাউন্ট তৈরি করুন',
      loginTitle: 'অ্যাডমিন লগইন',
      loginDesc: 'আপনার পোর্টফোলিও পরিচালনা করতে অ্যাডমিন তথ্য দিয়ে লগইন করুন।',
      loginBtn: 'লগইন করুন',
      tabs: {
        profile: 'প্রোফাইল / আমার সম্পর্কে',
        projects: 'প্রজেক্ট ম্যানেজার',
        contact: 'যোগাযোগের তথ্য ও বার্তা',
        xampp: 'XAMPP PHP ও MySQL কোড',
      },
      profileAdmin: {
        heading: 'প্রোফাইল ও পরিচিতি সম্পাদনা',
        description: 'আপনার প্রদর্শিত নাম, পদবি, হিরো শিরোনাম এবং বাংলা ও ইংরেজি বায়ো আপডেট করুন।',
        nameEnLabel: 'নাম (ইংরেজি)',
        nameBnLabel: 'নাম (বাংলা)',
        roleEnLabel: 'অবস্থান ও পদবি (ইংরেজি)',
        roleBnLabel: 'অবস্থান ও পদবি (বাংলা)',
        headlineEnLabel: 'হিরো শিরোনাম (ইংরেজি)',
        headlineBnLabel: 'হিরো শিরোনাম (বাংলা)',
        leadEnLabel: 'হিরো পরিচিতি (ইংরেজি)',
        leadBnLabel: 'হিরো পরিচিতি (বাংলা)',
        aboutTitleEnLabel: 'আমার সম্পর্কে শিরোনাম (ইংরেজি)',
        aboutTitleBnLabel: 'আমার সম্পর্কে শিরোনাম (বাংলা)',
        bioEnLabel: 'জীবনবৃত্তান্ত অনুচ্ছেদ (ইংরেজি)',
        bioBnLabel: 'জীবনবৃত্তান্ত অনুচ্ছেদ (বাংলা)',
        bioHint: 'প্রতিটি অনুচ্ছেদের মাঝে একটি খালি লাইন দিন।',
        saveBtn: 'প্রোফাইল সংরক্ষণ করুন',
        savedMsg: 'প্রোফাইল ও পরিচিতি তথ্য লাইভ আপডেট হয়েছে।',
      },
      contactAdmin: {
        infoHeading: 'যোগাযোগ ও সোশ্যাল লিংক',
        infoDesc: 'ইমেইল, ঠিকানা, কাজের অবস্থা এবং সোশ্যাল প্রোফাইল লিংক পরিবর্তন করুন।',
        emailLabel: 'পাবলিক ইমেইল',
        locationEnLabel: 'অবস্থান (ইংরেজি)',
        locationBnLabel: 'অবস্থান (বাংলা)',
        availabilityEnLabel: 'বর্তমান অবস্থা (ইংরেজি)',
        availabilityBnLabel: 'বর্তমান অবস্থা (বাংলা)',
        githubLabel: 'GitHub লিংক',
        linkedinLabel: 'LinkedIn লিংক',
        facebookLabel: 'Facebook লিংক',
        whatsappLabel: 'দ্রুত বার্তা / WhatsApp লিংক',
        saveInfoBtn: 'যোগাযোগের তথ্য সংরক্ষণ',
        infoSavedMsg: 'যোগাযোগের তথ্য লাইভ আপডেট হয়েছে।',
        messagesHeading: 'প্রাপ্ত যোগাযোগের বার্তা',
      },
      messages: {
        totalLabel: 'মোট বার্তা',
        unreadLabel: 'অপঠিত',
        filterAll: 'সবগুলো',
        filterUnread: 'শুধু অপঠিত',
        empty: 'এখনো কোনো বার্তা আসেনি।',
        markRead: 'পঠিত চিহ্নিত করুন',
        markUnread: 'অপঠিত চিহ্নিত করুন',
        deleteBtn: 'মুছে ফেলুন',
        statusRead: 'পঠিত',
        statusUnread: 'নতুন',
      },
      projectsAdmin: {
        addTitle: 'নতুন প্রজেক্ট যোগ করুন',
        editTitle: 'প্রজেক্ট সম্পাদনা করুন',
        titleEnLabel: 'শিরোনাম (ইংরেজি)',
        titleBnLabel: 'শিরোনাম (বাংলা)',
        categoryLabel: 'ক্যাটাগরি',
        yearLabel: 'বছর',
        techLabel: 'প্রযুক্তি (কমা দিয়ে আলাদা)',
        summaryEnLabel: 'সংক্ষিপ্ত বিবরণ (ইংরেজি)',
        summaryBnLabel: 'সংক্ষিপ্ত বিবরণ (বাংলা)',
        detailsEnLabel: 'বিস্তারিত আর্কিটেকচার (ইংরেজি)',
        detailsBnLabel: 'বিস্তারিত আর্কিটেকচার (বাংলা)',
        imageLabel: 'প্রিভিউ ছবির পাথ',
        liveUrlLabel: 'লাইভ প্রিভিউ লিংক',
        githubUrlLabel: 'GitHub লিংক',
        saveBtn: 'প্রজেক্ট যোগ করুন',
        updateBtn: 'পরিবর্তন সংরক্ষণ করুন',
        cancelEdit: 'বাতিল করুন',
        editBtn: 'সম্পাদনা',
        deleteBtn: 'মুছে ফেলুন',
      },
      xamppGuide: {
        heading: 'XAMPP-এ চালানোর জন্য সম্পূর্ণ (HTML, Bootstrap, JS, PHP ও MySQL) কোড',
        description:
          'এই ফাইলগুলো সরাসরি C:\\xampp\\htdocs\\marzia-portfolio\\ ফোল্ডারে রাখুন এবং phpMyAdmin-এ database.sql ইম্পোর্ট করুন।',
        copyBtn: 'কপি করুন',
        copiedBtn: 'কপি হয়েছে',
      },
    },
  },
};
