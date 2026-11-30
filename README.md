# Cinemora — Official Website & Web Portal

[![Status](https://img.shields.io/badge/Status-Live%20Production-success.svg)](https://cinemora-in.netlify.app)
[![Hosting](https://img.shields.io/badge/Hosting-Netlify-blue.svg)](https://www.netlify.com)
[![License](https://img.shields.io/badge/License-Copyright%20Cinemora-gold.svg)](#leadership)

The official web platform, marketing portal, and Android application distribution hub for **Cinemora** — *Where Your Film Deserves a Screen*.

🌐 **Live Production URL**: [https://cinemora-in.netlify.app](https://cinemora-in.netlify.app)

---

## 🌟 Key Features & Pages

- **Landing Page (`index.html`)**:
  - High-impact cinematic sapphire theme with frosted glass navigation.
  - Direct 1-tap download for the latest **Cinemora Android APK** (`Cinemora.apk`).
  - Feature spotlights: Google Drive 4K streaming, 120 FPS gesture controls, digital premiere passes, and Creator Studio.
  - **Leadership & Vision**: Official bio cards for Founders **Tusharavind Sonti** and **P Shashank**.
  - **Schema.org Knowledge Graph**: Embedded JSON-LD structured data for Google Search rich snippets.
- **Competition Portal (`competition.html`)**:
  - Official hub for the **CINEMORA GLOBAL SHORT FILM COMPETITION 2026**.
  - Timeline, submission guidelines, jury criteria, categories, and direct registration workflow.
- **Legal & Compliance**:
  - `privacy.html`: Comprehensive privacy policy meeting DPDP Act 2023 and GDPR standards.
  - `terms.html`: Creator terms, intellectual property ownership, and viewer guidelines.
  - `delete-account.html`: User account and personal data deletion request form.
- **SEO & Search Engines**:
  - `sitemap.xml`: Up-to-date sitemap covering all production routes with priority weights.
  - `robots.txt`: Crawler accessibility rules pointing to `sitemap.xml`.
  - `app-ads.txt`: IAB industry-standard ads verification.
  - `_headers`: Netlify edge caching and APK binary attachment header rules.

---

## 📂 Project Structure

```
cinemora-web/
├── assets/                           # High-res brand visuals & UI screenshots
│   ├── cinemora_icon.png             # Official Cinemora app icon
│   ├── horizontal_logo.png           # Primary horizontal brand emblem
│   ├── founder_tusharavind.jpg       # Founder photo: Tusharavind Sonti
│   ├── cofounder_shashank.jpg        # Co-Founder photo: P Shashank
│   ├── emblem.png / favicon.png      # Favicons and brand emblems
│   └── screenshots/                  # High-definition app capture gallery
├── app.js                            # Interactive client scripts (modals, smooth scroll)
├── Cinemora.apk                      # Latest compiled Android production APK
├── competition.html                  # Global Short Film Competition 2026 page
├── delete-account.html               # User data deletion portal
├── index.html                        # Main landing website
├── manifest.json                     # PWA web manifest
├── privacy.html                      # Privacy policy
├── robots.txt                        # Search engine crawler instructions
├── server.js                         # Node.js local preview server
├── sitemap.xml                       # XML Sitemap for Google Search Console
├── styles.css                        # Complete cinematic design system
├── terms.html                        # Terms and conditions
├── _headers                          # Netlify HTTP headers & MIME mappings
└── README.md                         # Documentation
```

---

## 🚀 How to Run Locally

### Option 1: Using Python
```bash
python -m http.server 8080
```
Open [http://localhost:8080](http://localhost:8080) in any web browser.

### Option 2: Using Node.js
```bash
node server.js
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🚀 How to Deploy to Netlify

### Automated CI/CD (Recommended)
1. Link your Netlify account to this GitHub repository (`LiveMentor-Ind/Cinemora_Website`).
2. Build command: *(leave blank)*
3. Publish directory: `.` *(root)*
4. Every time you push changes to the `main` branch, Netlify will auto-deploy the site within seconds!

### Manual Drag & Drop
1. Go to [Netlify Dashboard](https://app.netlify.com) &rarr; Select your site &rarr; **Deploys**.
2. Drag and drop the website folder or deploy zip directly onto Netlify.

---

## 👥 Leadership & Founders

- **Tusharavind Sonti** — *Founder & Chief Architect*
- **P Shashank** — *Co-Founder & Head of Operations*

---

## 📄 License & Rights
Copyright © 2026 Cinemora. All rights reserved.
Official contact: `cineai257@gmail.com`
