// Clear everything and start fresh
document.body.innerHTML = '';
document.head.innerHTML = '';

// Created full HTML with CSS
const html = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Interactive Resume - Abdishakur</title>
    <style>
        /* RESET AND BASE */
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        
        html {
            scroll-behavior: smooth;
        }
        
        body {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: #333;
            min-height: 100vh;
            transition: all 0.3s ease;
            overflow-x: hidden;
        }
        
        /* LOADER */
        #loader {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            z-index: 9999;
            transition: opacity 0.5s ease;
        }
        
        .loader-spinner {
            width: 60px;
            height: 60px;
            border: 5px solid rgba(255, 255, 255, 0.3);
            border-top: 5px solid white;
            border-radius: 50%;
            animation: spin 1s linear infinite;
            margin-bottom: 20px;
        }
        
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
        
        .loader-text {
            color: white;
            font-size: 1.2rem;
            text-align: center;
        }
        
        /* HEADER */
        header {
            background: white;
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            z-index: 1000;
            box-shadow: 0 2px 20px rgba(0, 0, 0, 0.1);
            padding: 15px 0;
            transition: all 0.3s ease;
        }
        
        .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 20px;
        }
        
        .header-content {
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        
        .logo {
            font-size: 1.8rem;
            font-weight: 800;
            background: linear-gradient(45deg, #667eea, #764ba2);
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
            text-decoration: none;
        }
        
        /* NAVIGATION */
        .nav-links {
            display: flex;
            list-style: none;
            gap: 25px;
        }
        
        .nav-links a {
            text-decoration: none;
            color: #555;
            font-weight: 600;
            padding: 8px 16px;
            border-radius: 20px;
            transition: all 0.3s ease;
            position: relative;
        }
        
        .nav-links a:hover {
            background: linear-gradient(45deg, #667eea, #764ba2);
            color: white;
            transform: translateY(-2px);
        }
        
        .nav-links a.active {
            background: linear-gradient(45deg, #667eea, #764ba2);
            color: white;
        }
        
        /* BUTTONS */
        .btn {
            padding: 12px 28px;
            border: none;
            border-radius: 25px;
            font-weight: 600;
            font-size: 1rem;
            cursor: pointer;
            transition: all 0.3s ease;
            display: inline-flex;
            align-items: center;
            gap: 8px;
        }
        
        .btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
        }
        
        .btn-primary {
            background: linear-gradient(45deg, #667eea, #764ba2);
            color: white;
            box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
        }
        
        .btn-download {
            background: linear-gradient(45deg, #27ae60, #2ecc71);
            color: white;
            box-shadow: 0 4px 15px rgba(39, 174, 96, 0.3);
        }
        
        .btn-download:hover {
            box-shadow: 0 6px 20px rgba(39, 174, 96, 0.4);
        }
        
        /* MAIN CONTENT */
        main {
            min-height: 100vh;
            background: white;
            margin-top: 70px;
            border-radius: 0;
            transition: all 0.3s ease;
        }
        
        /* SECTIONS */
        .section {
            padding: 80px 0;
            display: none;
            animation: fadeIn 0.5s ease;
        }
        
        .section.active {
            display: block;
        }
        
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
        
        /* HOME SECTION */
        .hero {
            text-align: center;
            padding: 60px 20px;
            background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%);
            border-radius: 0 0 40px 40px;
            margin-bottom: 60px;
        }
        
        .hero h1 {
            font-size: 3.5rem;
            background: linear-gradient(45deg, #667eea, #764ba2);
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
            margin-bottom: 20px;
        }
        
        .hero h2 {
            font-size: 1.8rem;
            color: #666;
            margin-bottom: 30px;
            font-weight: 400;
        }
        
        .hero-buttons {
            display: flex;
            gap: 20px;
            justify-content: center;
            margin-top: 40px;
        }
        
        .stats {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 20px;
            margin-top: 60px;
        }
        
        .stat-box {
            text-align: center;
            padding: 30px;
            background: white;
            border-radius: 15px;
            box-shadow: 0 5px 20px rgba(0, 0, 0, 0.05);
            transition: transform 0.3s ease;
        }
        
        .stat-box:hover {
            transform: translateY(-5px);
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
        }
        
        .stat-number {
            font-size: 2.5rem;
            font-weight: 800;
            margin-bottom: 10px;
        }
        
        /* SKILLS SECTION */
        .skills-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 30px;
        }
        
        .skill-category {
            background: white;
            padding: 30px;
            border-radius: 20px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
            transition: transform 0.3s ease;
        }
        
        .skill-category:hover {
            transform: translateY(-5px);
            box-shadow: 0 15px 40px rgba(0, 0, 0, 0.15);
        }
        
        .skill-category h3 {
            color: #667eea;
            margin-bottom: 20px;
            font-size: 1.4rem;
        }
        
        .skill-tags {
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
        }
        
        .skill-tag {
            background: #e0f2fe;
            color: #0369a1;
            padding: 8px 16px;
            border-radius: 20px;
            font-weight: 600;
            font-size: 0.9rem;
            transition: all 0.3s ease;
            cursor: pointer;
        }
        
        .skill-tag:hover {
            background: #667eea;
            color: white;
            transform: scale(1.05);
        }
        
        /* EXPERIENCE SECTION */
        .timeline {
            position: relative;
            max-width: 800px;
            margin: 0 auto;
        }
        
        .timeline::before {
            content: '';
            position: absolute;
            left: 30px;
            top: 0;
            bottom: 0;
            width: 4px;
            background: linear-gradient(to bottom, #667eea, #764ba2);
            border-radius: 2px;
        }
        
        .timeline-item {
            display: flex;
            margin-bottom: 40px;
            position: relative;
            opacity: 0;
            transform: translateX(-20px);
            transition: all 0.5s ease;
        }
        
        .timeline-item.visible {
            opacity: 1;
            transform: translateX(0);
        }
        
        .timeline-date {
            width: 80px;
            flex-shrink: 0;
            font-weight: 600;
            color: #667eea;
            margin-top: 5px;
        }
        
        .timeline-content {
            background: white;
            padding: 25px;
            border-radius: 15px;
            box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
            margin-left: 30px;
            flex: 1;
            transition: all 0.3s ease;
        }
        
        .timeline-content:hover {
            transform: translateY(-5px);
            box-shadow: 0 15px 35px rgba(0, 0, 0, 0.15);
        }
        
        .achievements {
            list-style: none;
            margin-top: 15px;
        }
        
        .achievements li {
            padding: 8px 0;
            padding-left: 25px;
            position: relative;
        }
        
        .achievements li::before {
            content: '✓';
            position: absolute;
            left: 0;
            color: #27ae60;
            font-weight: bold;
        }
        
        /* PROJECTS SECTION */
        .projects-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
            gap: 30px;
        }
        
        .project-card {
            background: white;
            border-radius: 20px;
            overflow: hidden;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
            transition: all 0.3s ease;
            cursor: pointer;
            opacity: 0;
            transform: translateY(20px);
        }
        
        .project-card.visible {
            opacity: 1;
            transform: translateY(0);
        }
        
        .project-card:hover {
            transform: translateY(-10px);
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
        }
        
        .project-header {
            height: 180px;
            background: linear-gradient(45deg, #667eea, #764ba2);
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 3rem;
            color: white;
            transition: all 0.3s ease;
        }
        
        .project-card:hover .project-header {
            transform: scale(1.05);
        }
        
        .project-body {
            padding: 25px;
        }
        
        .project-tech {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
            margin: 15px 0;
        }
        
        .tech-tag {
            background: rgba(102, 126, 234, 0.1);
            color: #667eea;
            padding: 5px 12px;
            border-radius: 15px;
            font-size: 0.9rem;
            font-weight: 600;
            transition: all 0.3s ease;
        }
        
        .tech-tag:hover {
            background: #667eea;
            color: white;
            transform: scale(1.05);
        }
        
        /* CONTACT SECTION */
        .contact-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 40px;
        }
        
        .contact-info {
            background: white;
            padding: 40px;
            border-radius: 20px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
        }
        
        .contact-item {
            display: flex;
            align-items: center;
            gap: 15px;
            margin-bottom: 25px;
            padding: 15px;
            border-radius: 10px;
            transition: all 0.3s ease;
        }
        
        .contact-item:hover {
            background: rgba(102, 126, 234, 0.1);
            transform: translateX(5px);
        }
        
        .contact-icon {
            width: 50px;
            height: 50px;
            background: linear-gradient(45deg, #667eea, #764ba2);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-size: 1.2rem;
            transition: all 0.3s ease;
        }
        
        .contact-item:hover .contact-icon {
            transform: scale(1.1) rotate(10deg);
        }
        
        .contact-form {
            background: white;
            padding: 40px;
            border-radius: 20px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
        }
        
        .form-group {
            margin-bottom: 25px;
        }
        
        .form-label {
            display: block;
            margin-bottom: 8px;
            color: #555;
            font-weight: 600;
        }
        
        .form-input {
            width: 100%;
            padding: 15px;
            border: 2px solid #eee;
            border-radius: 10px;
            font-size: 1rem;
            transition: all 0.3s ease;
        }
        
        .form-input:focus {
            outline: none;
            border-color: #667eea;
            box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
            transform: translateY(-2px);
        }
        
        /* HELP SECTION */
        .help-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 30px;
        }
        
        .help-card {
            background: white;
            padding: 30px;
            border-radius: 20px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
            text-align: center;
            cursor: pointer;
            transition: all 0.3s ease;
        }
        
        .help-card:hover {
            transform: translateY(-10px) scale(1.02);
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
        }
        
        .help-icon {
            font-size: 3rem;
            margin-bottom: 20px;
            color: #667eea;
            transition: all 0.3s ease;
        }
        
        .help-card:hover .help-icon {
            transform: scale(1.2) rotate(5deg);
        }
        
        .faq-section {
            margin-top: 60px;
        }
        
        .faq-item {
            background: white;
            margin-bottom: 15px;
            border-radius: 10px;
            overflow: hidden;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
            transition: all 0.3s ease;
        }
        
        .faq-item:hover {
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
        }
        
        .faq-question {
            padding: 20px;
            cursor: pointer;
            display: flex;
            justify-content: space-between;
            align-items: center;
            font-weight: 600;
            transition: all 0.3s ease;
        }
        
        .faq-question:hover {
            background: rgba(102, 126, 234, 0.05);
        }
        
        .faq-answer {
            padding: 0 20px;
            max-height: 0;
            overflow: hidden;
            transition: all 0.3s ease;
        }
        
        .faq-item.active .faq-answer {
            padding: 0 20px 20px;
            max-height: 500px;
        }
        
        /* MODAL */
        .modal-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 2000;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
        }
        
        .modal-overlay.active {
            opacity: 1;
            visibility: visible;
        }
        
        .modal-content {
            background: white;
            padding: 30px;
            border-radius: 20px;
            max-width: 500px;
            width: 90%;
            position: relative;
            transform: translateY(-20px);
            transition: all 0.3s ease;
            box-shadow: 0 20px 50px rgba(0, 0, 0, 0.3);
        }
        
        .modal-overlay.active .modal-content {
            transform: translateY(0);
        }
        
        /* FOOTER */
        footer {
            background: linear-gradient(45deg, #667eea, #764ba2);
            color: white;
            padding: 60px 0 30px;
            margin-top: 80px;
        }
        
        .footer-content {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 40px;
            margin-bottom: 40px;
        }
        
        .social-links {
            display: flex;
            gap: 15px;
            margin-top: 20px;
        }
        
        .social-link {
            width: 40px;
            height: 40px;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.1);
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            text-decoration: none;
            transition: all 0.3s ease;
        }
        
        .social-link:hover {
            background: white;
            color: #667eea;
            transform: translateY(-3px) scale(1.1);
        }
        
        .copyright {
            text-align: center;
            padding-top: 30px;
            border-top: 1px solid rgba(255, 255, 255, 0.1);
            color: rgba(255, 255, 255, 0.7);
        }
        
        /* MOBILE MENU */
        .mobile-menu-btn {
            display: none;
            background: none;
            border: none;
            font-size: 1.5rem;
            color: #667eea;
            cursor: pointer;
            padding: 10px;
            border-radius: 5px;
            transition: all 0.3s ease;
        }
        
        .mobile-menu-btn:hover {
            background: rgba(102, 126, 234, 0.1);
        }
        
        .mobile-menu-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            z-index: 999;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
        }
        
        .mobile-menu-overlay.active {
            opacity: 1;
            visibility: visible;
        }
        
        .mobile-menu {
            position: fixed;
            top: 0;
            right: -300px;
            width: 280px;
            height: 100%;
            background: white;
            z-index: 1000;
            transition: right 0.3s ease;
            padding: 80px 20px 20px;
            box-shadow: -5px 0 30px rgba(0, 0, 0, 0.1);
        }
        
        .mobile-menu.active {
            right: 0;
        }
        
        .mobile-menu-links {
            list-style: none;
        }
        
        .mobile-menu-links a {
            display: block;
            padding: 15px;
            text-decoration: none;
            color: #333;
            font-weight: 600;
            border-radius: 10px;
            margin-bottom: 10px;
            transition: all 0.3s ease;
        }
        
        .mobile-menu-links a:hover {
            background: linear-gradient(45deg, #667eea, #764ba2);
            color: white;
            transform: translateX(5px);
        }
        
        /* RESPONSIVE */
        @media (max-width: 768px) {
            .hero h1 {
                font-size: 2.5rem;
            }
            
            .hero-buttons {
                flex-direction: column;
                align-items: center;
            }
            
            .btn {
                width: 100%;
                justify-content: center;
            }
            
            .nav-links {
                display: none;
            }
            
            .mobile-menu-btn {
                display: block;
            }
            
            .projects-grid, .skills-grid {
                grid-template-columns: 1fr;
            }
        }
        
        /* DARK MODE */
        body.dark-mode {
            background: #121212;
            color: #f0f0f0;
        }
        
        body.dark-mode main {
            background: #1a1a1a;
        }
        
        body.dark-mode header {
            background: #1a1a1a;
            box-shadow: 0 2px 20px rgba(0, 0, 0, 0.3);
        }
        
        body.dark-mode .nav-links a {
            color: #ccc;
        }
        
        body.dark-mode .hero {
            background: linear-gradient(135deg, #1e1e1e 0%, #2d2d2d 100%);
        }
        
        body.dark-mode .stat-box,
        body.dark-mode .skill-category,
        body.dark-mode .timeline-content,
        body.dark-mode .project-card,
        body.dark-mode .contact-info,
        body.dark-mode .contact-form,
        body.dark-mode .help-card,
        body.dark-mode .faq-item {
            background: #2d2d2d;
            color: #f0f0f0;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        }
        
        body.dark-mode .form-input {
            background: #333;
            border-color: #444;
            color: #f0f0f0;
        }
        
        body.dark-mode .form-input:focus {
            border-color: #667eea;
        }
        
        body.dark-mode footer {
            background: linear-gradient(45deg, #1a1a1a, #2d2d2d);
        }
        
        body.dark-mode .mobile-menu {
            background: #1a1a1a;
        }
        
        body.dark-mode .mobile-menu-links a {
            color: #ccc;
        }
        
        /* SCROLL BAR */
        ::-webkit-scrollbar {
            width: 10px;
        }
        
        ::-webkit-scrollbar-track {
            background: #f1f1f1;
        }
        
        ::-webkit-scrollbar-thumb {
            background: linear-gradient(45deg, #667eea, #764ba2);
            border-radius: 5px;
        }
        
        body.dark-mode ::-webkit-scrollbar-track {
            background: #2d2d2d;
        }
        
        body.dark-mode ::-webkit-scrollbar-thumb {
            background: linear-gradient(45deg, #667eea, #764ba2);
        }
        
        /* PROGRESS BAR */
        .progress-bar {
            position: fixed;
            top: 0;
            left: 0;
            width: 0%;
            height: 3px;
            background: linear-gradient(45deg, #667eea, #764ba2);
            z-index: 1001;
            transition: width 0.1s ease;
        }
        
        /* BACK TO TOP */
        .back-to-top {
            position: fixed;
            bottom: 30px;
            right: 30px;
            width: 50px;
            height: 50px;
            background: linear-gradient(45deg, #667eea, #764ba2);
            color: white;
            border: none;
            border-radius: 50%;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.2rem;
            box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
            z-index: 999;
            opacity: 0;
            visibility: hidden;
            transform: translateY(20px);
            transition: all 0.3s ease;
        }
        
        .back-to-top.visible {
            opacity: 1;
            visibility: visible;
            transform: translateY(0);
        }
        
        .back-to-top:hover {
            transform: translateY(-5px) scale(1.1);
            box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4);
        }
    </style>
</head>
<body>
    <!-- LOADER -->
    <div id="loader">
        <div class="loader-spinner"></div>
        <div class="loader-text">WELCOME...</div>
    </div>

    <!-- PROGRESS BAR -->
    <div class="progress-bar" id="progressBar"></div>

    <!-- BACK TO TOP -->
    <button class="back-to-top" id="backToTop">↑</button>

    <!-- HEADER -->
    <header>
        <div class="container header-content">
            <a href="#home" class="logo" id="logo">Abdishakur<span>.</span></a>
            
            <ul class="nav-links">
                <li><a href="#home" class="nav-link active" onclick="showSection('home')">Home</a></li>
                <li><a href="#skills" class="nav-link" onclick="showSection('skills')">Skills</a></li>
                <li><a href="#experience" class="nav-link" onclick="showSection('experience')">Experience</a></li>
                <li><a href="#projects" class="nav-link" onclick="showSection('projects')">Projects</a></li>
                <li><a href="#contact" class="nav-link" onclick="showSection('contact')">Contact</a></li>
                <li><a href="#help" class="nav-link" onclick="showSection('help')">Help</a></li>
            </ul>
            
            <div style="display: flex; align-items: center; gap: 15px;">
                <button class="btn btn-download" id="downloadBtn" onclick="downloadCV()">📄 Download CV</button>
                <button class="btn btn-primary" id="themeToggle" onclick="toggleTheme()">🌙 Theme</button>
                <button class="mobile-menu-btn" id="mobileMenuBtn" onclick="toggleMobileMenu()">☰</button>
            </div>
        </div>
    </header>

    <!-- MOBILE MENU -->
    <div class="mobile-menu-overlay" id="mobileMenuOverlay" onclick="closeMobileMenu()"></div>
    <div class="mobile-menu" id="mobileMenu">
        <ul class="mobile-menu-links">
            <li><a href="#home" onclick="showSection('home'); closeMobileMenu();">🏠 Home</a></li>
            <li><a href="#skills" onclick="showSection('skills'); closeMobileMenu();">💼 Skills</a></li>
            <li><a href="#experience" onclick="showSection('experience'); closeMobileMenu();">📈 Experience</a></li>
            <li><a href="#projects" onclick="showSection('projects'); closeMobileMenu();">🚀 Projects</a></li>
            <li><a href="#contact" onclick="showSection('contact'); closeMobileMenu();">📧 Contact</a></li>
            <li><a href="#help" onclick="showSection('help'); closeMobileMenu();">❓ Help</a></li>
        </ul>
    </div>

    <!-- MAIN CONTENT -->
    <main>
        <!-- HOME -->
        <section id="home" class="section active">
            <div class="hero">
                <div class="container">
                    <h1 id="heroName">Abdishakur ibrahim</h1>
                    <h2 id="heroTitle">Junior front-end Developer</h2>
                    <p id="heroDescription" style="max-width: 600px; margin: 0 auto; font-size: 1.2rem;">
                        Passionate developer with 2+ years experience creating modern web applications. 
                        Specialized in JavaScript, React, Node.js, and cloud technologies.
                    </p>
                    
                    <div class="hero-buttons">
                        <button class="btn btn-primary" id="viewProjectsBtn" onclick="showSection('projects')">🚀 View Projects</button>
                        <button class="btn btn-download" id="contactMeBtn" onclick="showSection('contact')">📧 Contact Me</button>
                    </div>
                    
                    <div class="stats">
                        <div class="stat-box">
                            <div class="stat-number" style="color: #667eea;">5+</div>
                            <div>Years Experience</div>
                        </div>
                        <div class="stat-box">
                            <div class="stat-number" style="color: #27ae60;">50+</div>
                            <div>Projects Completed</div>
                        </div>
                        <div class="stat-box">
                            <div class="stat-number" style="color: #e74c3c;">24/7</div>
                            <div>Support Available</div>
                        </div>
                        <div class="stat-box">
                            <div class="stat-number" style="color: #f59e0b;">100%</div>
                            <div>Client Satisfaction</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- SKILLS -->
        <section id="skills" class="section">
            <div class="container">
                <h2 style="font-size: 2.5rem; text-align: center; margin-bottom: 50px;">My Skills</h2>
                <div class="skills-grid" id="skillsContainer"></div>
            </div>
        </section>

        <!-- EXPERIENCE -->
        <section id="experience" class="section">
            <div class="container">
                <h2 style="font-size: 2.5rem; text-align: center; margin-bottom: 50px;">Work Experience</h2>
                <div class="timeline" id="experienceContainer"></div>
            </div>
        </section>

        <!-- PROJECTS -->
        <section id="projects" class="section">
            <div class="container">
                <h2 style="font-size: 2.5rem; text-align: center; margin-bottom: 50px;">My Projects</h2>
                <div class="projects-grid" id="projectsContainer"></div>
            </div>
        </section>

        <!-- CONTACT -->
        <section id="contact" class="section">
            <div class="container">
                <h2 style="font-size: 2.5rem; text-align: center; margin-bottom: 50px;">Get In Touch</h2>
                <div class="contact-grid">
                    <div class="contact-info">
                        <h3>Contact Information</h3>
                        <div class="contact-item">
                            <div class="contact-icon">📧</div>
                            <div>
                                <h4>Email</h4>
                                <p>ahmed.dev@example.com</p>
                            </div>
                        </div>
                        <div class="contact-item">
                            <div class="contact-icon">📱</div>
                            <div>
                                <h4>Phone</h4>
                                <p>+252614746448</p>
                            </div>
                        </div>
                        <div class="contact-item">
                            <div class="contact-icon">📍</div>
                            <div>
                                <h4>Location</h4>
                                <p>Mogadishu, Somalia</p>
                            </div>
                        </div>
                        <div class="social-links">
                            <a href="#" class="social-link">in</a>
                            <a href="#" class="social-link">gh</a>
                            <a href="#" class="social-link">tw</a>
                            <a href="#" class="social-link">wa</a>
                        </div>
                    </div>
                    
                    <div class="contact-form">
                        <h3>Send Message</h3>
                        <div class="form-group">
                            <label class="form-label">Name</label>
                            <input type="text" class="form-input" id="contactName" placeholder="Your name">
                        </div>
                        <div class="form-group">
                            <label class="form-label">Email</label>
                            <input type="email" class="form-input" id="contactEmail" placeholder="your@email.com">
                        </div>
                        <div class="form-group">
                            <label class="form-label">Message</label>
                            <textarea class="form-input" id="contactMessage" rows="5" placeholder="Your message..."></textarea>
                        </div>
                        <button class="btn btn-primary" id="sendMessageBtn" onclick="sendMessage()">📤 Send Message</button>
                    </div>
                </div>
            </div>
        </section>

        <!-- HELP -->
        <section id="help" class="section">
            <div class="container">
                <h2 style="font-size: 2.5rem; text-align: center; margin-bottom: 50px;">Help & Support</h2>
                
                <div class="help-grid">
                    <div class="help-card" onclick="showHelpModal('faq')">
                        <div class="help-icon">❓</div>
                        <h3>FAQ</h3>
                        <p>Find answers to common questions</p>
                    </div>
                    
                    <div class="help-card" onclick="showHelpModal('download')">
                        <div class="help-icon">📥</div>
                        <h3>Download CV</h3>
                        <p>Get my resume in PDF format</p>
                    </div>
                    
                    <div class="help-card" onclick="showHelpModal('contact')">
                        <div class="help-icon">📞</div>
                        <h3>Contact Support</h3>
                        <p>Get immediate assistance</p>
                    </div>
                    
                    <div class="help-card" onclick="showHelpModal('features')">
                        <div class="help-icon">✨</div>
                        <h3>Features Guide</h3>
                        <p>Learn how to use this website</p>
                    </div>
                </div>
                
                <div class="faq-section">
                    <h3 style="margin-bottom: 30px; font-size: 1.8rem;">Frequently Asked Questions</h3>
                    <div id="faqContainer"></div>
                </div>
            </div>
        </section>
    </main>

    <!-- FOOTER -->
    <footer>
        <div class="container">
            <div class="footer-content">
                <div>
                    <h3>Abdishakur ibrahim</h3>
                    <p>Junior front-end developer</p>
                    <p>Building amazing web experiences</p>
                </div>
                
                <div>
                    <h3>Quick Links</h3>
                    <ul style="list-style: none;">
                        <li><a href="#home" onclick="showSection('home')" style="color: white; text-decoration: none;">Home</a></li>
                        <li><a href="#skills" onclick="showSection('skills')" style="color: white; text-decoration: none;">Skills</a></li>
                        <li><a href="#projects" onclick="showSection('projects')" style="color: white; text-decoration: none;">Projects</a></li>
                        <li><a href="#help" onclick="showSection('help')" style="color: white; text-decoration: none;">Help</a></li>
                    </ul>
                </div>
                
                <div>
                    <h3>Connect With Me</h3>
                    <div class="social-links">
                        <a href="#" class="social-link">in</a>
                        <a href="#" class="social-link">gh</a>
                        <a href="#" class="social-link">tw</a>
                        <a href="#" class="social-link">ig</a>
                    </div>
                </div>
            </div>
            
            <div class="copyright">
                <p>© 2026 Abdishakur ibrahim. All rights reserved.</p>
                <p style="margin-top: 10px;">Made with  using JavaScript</p>
            </div>
        </div>
    </footer>

    <!-- MODAL -->
    <div class="modal-overlay" id="modalOverlay" onclick="closeModal()">
        <div class="modal-content" onclick="event.stopPropagation()" id="modalContent"></div>
    </div>
</body>
</html>
`;

// Inject the HTML
document.write(html);

// Wait for DOM to load
setTimeout(() => {
    // RESUME DATA
    const resumeData = {
        name: "Abdishakur ibrahim",
        title: "junior front-end Developer",
        email: "abdishakur@gmail.com",
        phone: "+252614746448",
        location: "Mogadishu, Somalia",
        summary: "Passionate developer with 2+ years experience creating modern web applications. Specialized in JavaScript, React, Node.js, and cloud technologies.",
        skills: [
            {
                category: "Frontend Development",
                items: ["HTML5/CSS3", "JavaScript (ES6+)", "React.js", "Vue.js", "TypeScript", "Tailwind CSS", "Responsive Design", "Web Performance"]
            },
            {
                category: "Backend Development",
                items: ["Node.js", "Express.js", "Python", "Django", "REST APIs", "GraphQL", "Authentication", "Database Design"]
            },
            {
                category: "Database & DevOps",
                items: ["MongoDB", "PostgreSQL", "MySQL", "AWS", "Docker", "Git", "CI/CD", "Linux Server", "Nginx"]
            },
            {
                category: "Soft Skills",
                items: ["Team Leadership", "Problem Solving", "Communication", "Project Management", "Agile/Scrum", "Client Management"]
            }
        ],
        experience: [
            {
                title: "junior front-end developer",
                company: "TechCorp International",
                period: "2022 - Present",
                achievements: [
                    "Led development of enterprise SaaS platform serving 10,000+ users",
                    "Reduced page load time by 60% through code optimization",
                    "Mentored 5 junior developers and improved team productivity",
                    "Implemented microservices architecture reducing downtime by 40%"
                ]
            },
            {
                title: "Frontend Team Lead",
                company: "Digital Solutions Ltd",
                period: "2020 - 2022",
                achievements: [
                    "Managed team of 8 developers building client applications",
                    "Delivered 15+ client projects with 100% satisfaction rate",
                    "Improved user experience by 40% through UI/UX optimizations",
                    "Implemented CI/CD pipeline reducing deployment time by 70%"
                ]
            },
            {
                title: "Web Developer",
                company: "Startup Ventures",
                period: "2018 - 2020",
                achievements: [
                    "Built 50+ responsive websites for various industries",
                    "Improved SEO rankings by 40% for client websites",
                    "Maintained 100% client satisfaction through timely delivery",
                    "Learned React and Node.js through hands-on project work"
                ]
            }
        ],
        projects: [
            {
                name: "E-Commerce Platform",
                description: "Complete online shopping solution with admin dashboard, cart, checkout, and payment integration.",
                tech: ["React", "Node.js", "MongoDB", "Stripe", "Redux"],
                status: "Live",
                details: "Full-featured e-commerce platform with user authentication, product management, shopping cart, payment processing (Stripe integration), order tracking, and admin dashboard. Supports multiple payment methods and real-time inventory tracking.",
                features: ["User authentication & authorization", "Shopping cart & checkout", "Payment gateway integration", "Admin dashboard", "Order tracking", "Inventory management"],
                icon: "🛒"
            },
            {
                name: "Task Management App",
                description: "Collaborative project management tool with real-time updates and team features.",
                tech: ["Next.js", "Socket.io", "PostgreSQL", "Tailwind", "Prisma"],
                status: "In Development",
                details: "Real-time task management application with team collaboration features. Includes task assignment, progress tracking, file sharing, team chat, and project analytics. Built with real-time updates using Socket.io.",
                features: ["Real-time updates", "Team collaboration", "Task assignment", "File sharing", "Progress tracking", "Project analytics"],
                icon: "📋"
            },
            {
                name: "Weather Dashboard",
                description: "Real-time weather application with interactive maps and forecasts.",
                tech: ["Vue.js", "API Integration", "Chart.js", "PWA", "Leaflet"],
                status: "Live",
                details: "Weather dashboard with real-time data from multiple sources (OpenWeather API). Features include interactive maps, 7-day forecasts, weather alerts, location-based recommendations, and PWA capabilities for offline use.",
                features: ["Real-time weather data", "Interactive maps", "7-day forecasts", "Weather alerts", "PWA support", "Location-based recommendations"],
                icon: "🌤️"
            },
            {
                name: "Learning Platform",
                description: "Online education platform with video courses, quizzes, and progress tracking.",
                tech: ["React", "Firebase", "Video.js", "Material-UI", "Stripe"],
                status: "Live",
                details: "Online education platform offering video courses, quizzes, certificates, and progress tracking. Includes student dashboard, instructor panel, payment integration, and certificate generation.",
                features: ["Video courses", "Quizzes & assessments", "Progress tracking", "Certificate generation", "Payment integration", "Student dashboard"],
                icon: "🎓"
            }
        ],
        faqs: [
            {
                question: "How can I download your CV?",
                answer: "Click the 'Download CV' button in the header or visit the Help page and use the download option. You'll get a PDF version of my resume with all details."
            },
            {
                question: "What technologies do you specialize in?",
                answer: "I specialize in modern JavaScript frameworks (React, Vue), Node.js, Python, and cloud technologies like AWS. Check the Skills page for complete details of all technologies I work with."
            },
            {
                question: "Are you available for freelance work?",
                answer: "Yes, I'm available for freelance projects. Please contact me through the Contact page with your project details and I'll get back to you within 24 hours with a proposal."
            },
            {
                question: "How long does it take to complete a project?",
                answer: "Project timeline depends on complexity: Small websites (1-2 weeks), Medium applications (1-2 months), Large systems (3-6 months). I provide detailed timelines during project planning."
            },
            {
                question: "Do you provide ongoing support?",
                answer: "Yes, I offer 3 months of free support after project delivery, followed by optional maintenance packages at competitive rates. Support includes bug fixes, updates, and technical assistance."
            },
            {
                question: "What is your hourly rate?",
                answer: "My rates vary based on project complexity and duration. Contact me with your project details for a customized quote. I offer both hourly and project-based pricing."
            },
            {
                question: "Do you work remotely?",
                answer: "Yes, I work 100% remotely and have experience collaborating with international teams across different time zones using tools like Slack, Zoom, and Jira."
            },
            {
                question: "What is your development process?",
                answer: "I follow Agile methodology with regular updates, sprints, and client feedback. Process includes: Planning, Design, Development, Testing, Deployment, and Maintenance."
            }
        ]
    };

    // GLOBAL VARIABLES
    let currentSection = 'home';
    let isDarkMode = false;

    // INITIALIZE WEBSITE
    function initializeWebsite() {
        // Hide loader
        setTimeout(() => {
            const loader = document.getElementById('loader');
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.display = 'none';
                // Show home section with animation
                showSection('home');
            }, 500);
        }, 1500);

        // Populate content
        populateSkills();
        populateExperience();
        populateProjects();
        populateFAQ();
        
        // Initialize animations
        initAnimations();
        
        // Load saved theme
        loadTheme();
        
        // Set up scroll events
        setupScrollEvents();
        
        // Add hover effects
        addHoverEffects();
        
        console.log("Website initialized successfully!");
    }

    // POPULATE CONTENT FUNCTIONS
    function populateSkills() {
        const container = document.getElementById('skillsContainer');
        container.innerHTML = '';
        
        resumeData.skills.forEach((category, index) => {
            const div = document.createElement('div');
            div.className = 'skill-category';
            div.style.animationDelay = `${index * 0.1}s`;
            div.innerHTML = `
                <h3>${category.category}</h3>
                <div class="skill-tags">
                    ${category.items.map(item => `<span class="skill-tag" onclick="showSkillInfo('${item}')">${item}</span>`).join('')}
                </div>
            `;
            container.appendChild(div);
        });
    }

    function populateExperience() {
        const container = document.getElementById('experienceContainer');
        container.innerHTML = '';
        
        resumeData.experience.forEach((exp, index) => {
            const div = document.createElement('div');
            div.className = 'timeline-item';
            div.style.animationDelay = `${index * 0.2}s`;
            div.innerHTML = `
                <div class="timeline-date">${exp.period}</div>
                <div class="timeline-content" onclick="showExperienceDetails(${index})">
                    <h3>${exp.title}</h3>
                    <div style="color: #667eea; font-weight: 600; margin-bottom: 10px;">${exp.company}</div>
                    <ul class="achievements">
                        ${exp.achievements.slice(0, 2).map(ach => `<li>${ach}</li>`).join('')}
                        ${exp.achievements.length > 2 ? '<li>And more... (Click to see all)</li>' : ''}
                    </ul>
                </div>
            `;
            container.appendChild(div);
        });
    }

    function populateProjects() {
        const container = document.getElementById('projectsContainer');
        container.innerHTML = '';
        
        resumeData.projects.forEach((project, index) => {
            const div = document.createElement('div');
            div.className = 'project-card';
            div.style.animationDelay = `${index * 0.15}s`;
            div.innerHTML = `
                <div class="project-header">${project.icon}</div>
                <div class="project-body">
                    <h3 class="project-title">${project.name}</h3>
                    <span style="display: inline-block; padding: 5px 15px; border-radius: 15px; font-size: 0.8rem; font-weight: 600; background: ${project.status === 'Live' ? '#d1fae5' : '#fef3c7'}; color: ${project.status === 'Live' ? '#065f46' : '#92400e'}; margin-bottom: 15px;">
                        ${project.status}
                    </span>
                    <p style="margin-bottom: 15px;">${project.description}</p>
                    <div class="project-tech">
                        ${project.tech.map(t => `<span class="tech-tag">${t}</span>`).join('')}
                    </div>
                    <button class="btn btn-primary" onclick="showProjectDetails(${index})" style="margin-top: 15px; width: 100%;">
                        🔍 View Details
                    </button>
                </div>
            `;
            container.appendChild(div);
        });
    }

    function populateFAQ() {
        const container = document.getElementById('faqContainer');
        container.innerHTML = '';
        
        resumeData.faqs.forEach((faq, index) => {
            const div = document.createElement('div');
            div.className = 'faq-item';
            div.innerHTML = `
                <div class="faq-question" onclick="toggleFAQ(${index})">
                    <span>${faq.question}</span>
                    <span>▼</span>
                </div>
                <div class="faq-answer">
                    <p>${faq.answer}</p>
                </div>
            `;
            container.appendChild(div);
        });
    }

    // INTERACTIVITY FUNCTIONS
    function showSection(sectionId) {
        // Update current section
        currentSection = sectionId;
        
        // Hide all sections
        document.querySelectorAll('.section').forEach(section => {
            section.classList.remove('active');
        });
        
        // Show selected section
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.classList.add('active');
        }
        
        // Update navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${sectionId}`) {
                link.classList.add('active');
            }
        });
        
        // Close mobile menu
        closeMobileMenu();
        
        // Update URL hash
        window.location.hash = sectionId;
        
        // Trigger animations for the section
        setTimeout(() => {
            animateSectionElements(sectionId);
        }, 100);
    }

    function toggleTheme() {
        isDarkMode = !isDarkMode;
        document.body.classList.toggle('dark-mode');
        
        const themeBtn = document.getElementById('themeToggle');
        if (isDarkMode) {
            themeBtn.innerHTML = '☀️ Light Mode';
            themeBtn.style.background = 'linear-gradient(45deg, #f59e0b, #fbbf24)';
        } else {
            themeBtn.innerHTML = '🌙 Dark Mode';
            themeBtn.style.background = 'linear-gradient(45deg, #667eea, #764ba2)';
        }
        
        // Save theme preference
        localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
        
        // Show notification
        showNotification(`Switched to ${isDarkMode ? 'Dark' : 'Light'} Mode`);
    }

    function loadTheme() {
        const savedTheme = localStorage.getItem('theme');
        const themeBtn = document.getElementById('themeToggle');
        
        if (savedTheme === 'dark') {
            isDarkMode = true;
            document.body.classList.add('dark-mode');
            themeBtn.innerHTML = '☀️ Light Mode';
            themeBtn.style.background = 'linear-gradient(45deg, #f59e0b, #fbbf24)';
        } else {
            isDarkMode = false;
            themeBtn.innerHTML = '🌙 Dark Mode';
            themeBtn.style.background = 'linear-gradient(45deg, #667eea, #764ba2)';
        }
    }

    function downloadCV() {
        // Create CV content
        const content = `
==============================================
               RESUME - Abdishakur ibrahim
==============================================

JUNIOR FRONT-END DEVELOPER
${'='.repeat(46)}

CONTACT INFORMATION:
${'-'.repeat(46)}
📧 Email: ${resumeData.email}
📱 Phone: ${resumeData.phone}
📍 Location: ${resumeData.location}

PROFESSIONAL SUMMARY:
${'-'.repeat(46)}
${resumeData.summary}

TECHNICAL SKILLS:
${'-'.repeat(46)}
${resumeData.skills.map(category => `
${category.category.toUpperCase()}:
${category.items.map(item => `  • ${item}`).join('\n')}
`).join('\n')}

WORK EXPERIENCE:
${'-'.repeat(46)}
${resumeData.experience.map(exp => `
${exp.title}
${exp.company} | ${exp.period}

ACHIEVEMENTS:
${exp.achievements.map(ach => `  • ${ach}`).join('\n')}
`).join('\n\n')}

PROJECT PORTFOLIO:
${'-'.repeat(46)}
${resumeData.projects.map(proj => `
${proj.name} (${proj.status})
${proj.description}

TECHNOLOGIES: ${proj.tech.join(', ')}

KEY FEATURES:
${proj.features ? proj.features.map(f => `  • ${f}`).join('\n') : ''}
`).join('\n\n')}

EDUCATION & CERTIFICATIONS:
${'-'.repeat(46)}
• Bachelor of Computer Science - Jamhuriya university (2024-2029)
• AWS Certified Developer - Associate
• React Developer Certification
• Scrum Master Certified

REFERENCES:
${'-'.repeat(46)}
Available upon request.

==============================================
Generated on: ${new Date().toLocaleDateString()}
        `;
        
        // Create and trigger download
        const element = document.createElement('a');
        const file = new Blob([content], {type: 'text/plain'});
        element.href = URL.createObjectURL(file);
        element.download = 'Abdshakur_ibrahim_Resume.txt';
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);
        
        // Show success notification
        showNotification('✅ Resume downloaded successfully!');
        
        // Animate download button
        const btn = document.getElementById('downloadBtn');
        btn.style.transform = 'scale(0.95)';
        setTimeout(() => {
            btn.style.transform = 'scale(1)';
        }, 300);
    }

    function sendMessage() {
        const name = document.getElementById('contactName').value.trim();
        const email = document.getElementById('contactEmail').value.trim();
        const message = document.getElementById('contactMessage').value.trim();
        
        // Validation
        if (!name) {
            showNotification('❌ Please enter your name', 'error');
            document.getElementById('contactName').focus();
            return;
        }
        
        if (!email) {
            showNotification('❌ Please enter your email', 'error');
            document.getElementById('contactEmail').focus();
            return;
        }
        
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            showNotification('❌ Please enter a valid email address', 'error');
            document.getElementById('contactEmail').focus();
            return;
        }
        
        if (!message) {
            showNotification('❌ Please enter your message', 'error');
            document.getElementById('contactMessage').focus();
            return;
        }
        
        // Get button and save original state
        const btn = document.getElementById('sendMessageBtn');
        const originalHTML = btn.innerHTML;
        const originalBackground = btn.style.background;
        
        // Show sending state
        btn.innerHTML = '⏳ Sending...';
        btn.disabled = true;
        
        // Simulate sending
        setTimeout(() => {
            // Save to localStorage
            const formData = {
                name: name,
                email: email,
                message: message,
                date: new Date().toISOString(),
                read: false
            };
            
            let messages = JSON.parse(localStorage.getItem('contactMessages') || '[]');
            messages.push(formData);
            localStorage.setItem('contactMessages', JSON.stringify(messages));
            
            // Show success
            btn.innerHTML = '✅ Message Sent!';
            btn.style.background = 'linear-gradient(45deg, #27ae60, #2ecc71)';
            
            // Clear form
            document.getElementById('contactName').value = '';
            document.getElementById('contactEmail').value = '';
            document.getElementById('contactMessage').value = '';
            
            // Show notification
            showNotification('✅ Message sent successfully! I\'ll get back to you soon.');
            
            // Reset button after 2 seconds
            setTimeout(() => {
                btn.innerHTML = originalHTML;
                btn.style.background = originalBackground;
                btn.disabled = false;
            }, 2000);
        }, 1500);
    }

    function showProjectDetails(index) {
        const project = resumeData.projects[index];
        
        const modalContent = document.getElementById('modalContent');
        modalContent.innerHTML = `
            <div style="display: flex; align-items: center; gap: 15px; margin-bottom: 20px;">
                <div style="font-size: 2.5rem;">${project.icon}</div>
                <div>
                    <h3 style="margin: 0 0 5px 0;">${project.name}</h3>
                    <span style="display: inline-block; padding: 5px 15px; border-radius: 15px; font-size: 0.8rem; font-weight: 600; background: ${project.status === 'Live' ? '#d1fae5' : '#fef3c7'}; color: ${project.status === 'Live' ? '#065f46' : '#92400e'};">${project.status}</span>
                </div>
            </div>
            
            <div style="margin-bottom: 20px;">
                <h4 style="margin-bottom: 10px; color: #667eea;">📝 Description</h4>
                <p>${project.details}</p>
            </div>
            
            <div style="margin-bottom: 20px;">
                <h4 style="margin-bottom: 10px; color: #667eea;">⚙️ Technologies Used</h4>
                <div style="display: flex; flex-wrap: wrap; gap: 8px;">
                    ${project.tech.map(t => `<span style="background: rgba(102, 126, 234, 0.1); color: #667eea; padding: 8px 15px; border-radius: 15px; font-weight: 600;">${t}</span>`).join('')}
                </div>
            </div>
            
            <div style="margin-bottom: 30px;">
                <h4 style="margin-bottom: 10px; color: #667eea;">✨ Key Features</h4>
                <ul style="margin-left: 20px;">
                    ${project.features ? project.features.map(f => `<li style="margin-bottom: 8px;">${f}</li>`).join('') : ''}
                </ul>
            </div>
            
            <div style="display: flex; gap: 10px;">
                <button class="btn btn-primary" onclick="closeModal()" style="flex: 1;">Close</button>
                ${project.status === 'Live' ? `<button class="btn btn-download" onclick="window.open('#', '_blank')" style="flex: 1;">Visit Live Site</button>` : ''}
            </div>
        `;
        
        // Show modal with animation
        const modal = document.getElementById('modalOverlay');
        modal.classList.add('active');
        
        // Disable body scroll
        document.body.style.overflow = 'hidden';
    }

    function showExperienceDetails(index) {
        const exp = resumeData.experience[index];
        
        const modalContent = document.getElementById('modalContent');
        modalContent.innerHTML = `
            <div style="margin-bottom: 20px;">
                <h3 style="margin: 0 0 5px 0; color: #667eea;">${exp.title}</h3>
                <div style="font-weight: 600; margin-bottom: 5px;">${exp.company}</div>
                <div style="color: #666; margin-bottom: 15px;">${exp.period}</div>
            </div>
            
            <div style="margin-bottom: 30px;">
                <h4 style="margin-bottom: 10px; color: #667eea;">🏆 Key Achievements</h4>
                <ul style="margin-left: 20px;">
                    ${exp.achievements.map(ach => `<li style="margin-bottom: 10px; padding-left: 10px; border-left: 3px solid #667eea;">${ach}</li>`).join('')}
                </ul>
            </div>
            
            <button class="btn btn-primary" onclick="closeModal()" style="width: 100%;">Close Details</button>
        `;
        
        const modal = document.getElementById('modalOverlay');
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function showHelpModal(type) {
        let title = '';
        let content = '';
        
        switch(type) {
            case 'faq':
                title = 'Frequently Asked Questions';
                content = `
                    <p>Browse through the FAQ section below to find answers to common questions about my services, experience, and working process.</p>
                    <div style="background: #f8fafc; padding: 15px; border-radius: 10px; margin-top: 15px;">
                        <p><strong>💡 Tip:</strong> Click on any question to expand and see the answer.</p>
                    </div>
                `;
                break;
                
            case 'download':
                title = 'Download Options';
                content = `
                    <p>You can download my resume in the following formats:</p>
                    <ul style="margin-left: 20px; margin-top: 10px;">
                        <li style="margin-bottom: 10px;"><strong>📄 Text Format:</strong> Click the Download CV button in the header</li>
                        <li style="margin-bottom: 10px;"><strong>📧 PDF Format:</strong> Contact me directly for a formatted PDF version</li>
                        <li><strong>🔗 Online Version:</strong> This interactive website serves as my digital resume</li>
                    </ul>
                    <div style="background: #f8fafc; padding: 15px; border-radius: 10px; margin-top: 15px;">
                        <p><strong>✨ Pro Tip:</strong> The text version includes all the details from this website in a clean, readable format.</p>
                    </div>
                `;
                break;
                
            case 'contact':
                title = 'Contact Support';
                content = `
                    <p>For immediate assistance, please use one of the following methods:</p>
                    <ul style="margin-left: 20px; margin-top: 10px;">
                        <li style="margin-bottom: 10px;"><strong>📧 Email:</strong> ${resumeData.email} (Response within 24 hours)</li>
                        <li style="margin-bottom: 10px;"><strong>📱 Phone:</strong> ${resumeData.phone} (Available 9 AM - 6 PM)</li>
                        <li><strong>💬 Contact Form:</strong> Fill out the form on the Contact page for detailed inquiries</li>
                    </ul>
                    <div style="background: #f8fafc; padding: 15px; border-radius: 10px; margin-top: 15px;">
                        <p><strong>⏰ Response Time:</strong> I typically respond to all inquiries within 24 hours on business days.</p>
                    </div>
                `;
                break;
                
            case 'features':
                title = 'Website Features Guide';
                content = `
                    <p>This interactive resume website includes the following features:</p>
                    <ul style="margin-left: 20px; margin-top: 10px;">
                        <li style="margin-bottom: 8px;">🌙 <strong>Dark/Light Mode:</strong> Toggle button in the header</li>
                        <li style="margin-bottom: 8px;"> <strong>Downloadable Resume:</strong> Get my CV in text format</li>
                        <li style="margin-bottom: 8px;"> <strong>Interactive Sections:</strong> Click on skills, projects, and experience for details</li>
                        <li style="margin-bottom: 8px;"> <strong>Contact Form:</strong> Send me messages directly</li>
                        <li style="margin-bottom: 8px;"> <strong>FAQ Section:</strong> Click questions to expand answers</li>
                        <li style="margin-bottom: 8px;"> <strong>Mobile Responsive:</strong> Works perfectly on all devices</li>
                        <li><strong> Smooth Animations:</strong> Hover effects and transitions throughout</li>
                    </ul>
                `;
                break;
        }
        
        const modalContent = document.getElementById('modalContent');
        modalContent.innerHTML = `
            <h3 style="margin-bottom: 20px; color: #667eea;">${title}</h3>
            ${content}
            <div style="display: flex; gap: 10px; margin-top: 30px;">
                <button class="btn btn-primary" onclick="closeModal()" style="flex: 1;">Close</button>
                ${type === 'download' ? `<button class="btn btn-download" onclick="downloadCV(); closeModal();" style="flex: 1;">Download Now</button>` : ''}
            </div>
        `;
        
        const modal = document.getElementById('modalOverlay');
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function showSkillInfo(skill) {
        const modalContent = document.getElementById('modalContent');
        modalContent.innerHTML = `
            <h3 style="margin-bottom: 20px; color: #667eea;">${skill}</h3>
            <div style="margin-bottom: 20px;">
                <p>This is one of my core technical skills that I have developed through years of practical experience.</p>
                <div style="background: #f8fafc; padding: 15px; border-radius: 10px; margin-top: 15px;">
                    <p><strong> Experience Level:</strong> Expert</p>
                    <p><strong> Years of Experience:</strong> 3+ years</p>
                    <p><strong> Projects Used:</strong> Multiple commercial projects</p>
                </div>
            </div>
            <button class="btn btn-primary" onclick="closeModal()" style="width: 100%;">Close</button>
        `;
        
        const modal = document.getElementById('modalOverlay');
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function toggleFAQ(index) {
        const faqItem = document.querySelectorAll('.faq-item')[index];
        const isActive = faqItem.classList.contains('active');
        
        // Close all other FAQs
        document.querySelectorAll('.faq-item').forEach(item => {
            item.classList.remove('active');
            item.querySelector('.faq-question span:last-child').textContent = '▼';
        });
        
        // Toggle current FAQ
        if (!isActive) {
            faqItem.classList.add('active');
            faqItem.querySelector('.faq-question span:last-child').textContent = '▲';
        }
    }

    function closeModal() {
        const modal = document.getElementById('modalOverlay');
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    function toggleMobileMenu() {
        const menu = document.getElementById('mobileMenu');
        const overlay = document.getElementById('mobileMenuOverlay');
        
        menu.classList.toggle('active');
        overlay.classList.toggle('active');
        document.body.style.overflow = menu.classList.contains('active') ? 'hidden' : 'auto';
    }

    function closeMobileMenu() {
        const menu = document.getElementById('mobileMenu');
        const overlay = document.getElementById('mobileMenuOverlay');
        
        menu.classList.remove('active');
        overlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    function showNotification(message, type = 'success') {
        // Create notification element
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 25px;
            background: ${type === 'error' ? '#ef4444' : '#10b981'};
            color: white;
            border-radius: 10px;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
            z-index: 2001;
            animation: slideIn 0.3s ease, fadeOut 0.3s ease 2.7s forwards;
            display: flex;
            align-items: center;
            gap: 10px;
            font-weight: 600;
        `;
        
        // Add keyframes for animations
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes fadeOut {
                from { opacity: 1; }
                to { opacity: 0; }
            }
        `;
        document.head.appendChild(style);
        
        notification.innerHTML = `${message}`;
        document.body.appendChild(notification);
        
        // Remove notification after 3 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 3000);
    }

    // ANIMATION FUNCTIONS
    function initAnimations() {
        // Add animation classes to elements
        document.querySelectorAll('.timeline-item').forEach((item, index) => {
            item.style.animationDelay = `${index * 0.2}s`;
        });
        
        document.querySelectorAll('.project-card').forEach((card, index) => {
            card.style.animationDelay = `${index * 0.15}s`;
        });
        
        document.querySelectorAll('.skill-category').forEach((category, index) => {
            category.style.animationDelay = `${index * 0.1}s`;
        });
    }

    function animateSectionElements(sectionId) {
        const section = document.getElementById(sectionId);
        if (!section) return;
        
        // Animate timeline items in experience section
        if (sectionId === 'experience') {
            document.querySelectorAll('.timeline-item').forEach((item, index) => {
                setTimeout(() => {
                    item.classList.add('visible');
                }, index * 100);
            });
        }
        
        // Animate project cards in projects section
        if (sectionId === 'projects') {
            document.querySelectorAll('.project-card').forEach((card, index) => {
                setTimeout(() => {
                    card.classList.add('visible');
                }, index * 100);
            });
        }
    }

    function setupScrollEvents() {
        // Progress bar
        window.addEventListener('scroll', () => {
            const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (winScroll / height) * 100;
            document.getElementById('progressBar').style.width = scrolled + '%';
            
            // Back to top button
            const backToTop = document.getElementById('backToTop');
            if (winScroll > 300) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        });
        
        // Back to top functionality
        document.getElementById('backToTop').addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
        
        // Scroll animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, observerOptions);
        
        // Observe elements for scroll animations
        document.querySelectorAll('.timeline-item, .project-card').forEach(el => {
            observer.observe(el);
        });
    }

    function addHoverEffects() {
        // Add ripple effect to buttons
        document.querySelectorAll('.btn').forEach(btn => {
            btn.addEventListener('click', function(e) {
                const x = e.clientX - e.target.getBoundingClientRect().left;
                const y = e.clientY - e.target.getBoundingClientRect().top;
                
                const ripple = document.createElement('span');
                ripple.style.cssText = `
                    position: absolute;
                    background: rgba(255, 255, 255, 0.3);
                    border-radius: 50%;
                    transform: scale(0);
                    animation: ripple 0.6s linear;
                    pointer-events: none;
                `;
                
                const size = Math.max(this.clientWidth, this.clientHeight);
                ripple.style.width = ripple.style.height = size + 'px';
                ripple.style.left = x - size / 2 + 'px';
                ripple.style.top = y - size / 2 + 'px';
                
                this.style.position = 'relative';
                this.style.overflow = 'hidden';
                this.appendChild(ripple);
                
                // Add ripple animation
                const style = document.createElement('style');
                style.textContent = `
                    @keyframes ripple {
                        to {
                            transform: scale(4);
                            opacity: 0;
                        }
                    }
                `;
                document.head.appendChild(style);
                
                setTimeout(() => {
                    ripple.remove();
                }, 600);
            });
        });
        
        // Add typing effect to hero text
        const heroName = document.getElementById('heroName');
        const originalText = heroName.textContent;
        heroName.textContent = '';
        
        let i = 0;
        const typeWriter = () => {
            if (i < originalText.length) {
                heroName.textContent += originalText.charAt(i);
                i++;
                setTimeout(typeWriter, 50);
            }
        };
        
        // Start typing after loader
        setTimeout(typeWriter, 1600);
    }

    // GLOBAL FUNCTION EXPORTS
    window.showSection = showSection;
    window.toggleTheme = toggleTheme;
    window.downloadCV = downloadCV;
    window.sendMessage = sendMessage;
    window.showProjectDetails = showProjectDetails;
    window.showExperienceDetails = showExperienceDetails;
    window.showHelpModal = showHelpModal;
    window.showSkillInfo = showSkillInfo;
    window.toggleFAQ = toggleFAQ;
    window.closeModal = closeModal;
    window.toggleMobileMenu = toggleMobileMenu;
    window.closeMobileMenu = closeMobileMenu;

    // Initialize website when DOM is loaded
    document.addEventListener('DOMContentLoaded', initializeWebsite);
    
    // Also run initialization after a short delay to ensure everything is ready
    setTimeout(initializeWebsite, 100);
}, 100);