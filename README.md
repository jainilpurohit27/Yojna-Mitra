# 🇮🇳 Yojna Mitra – One Portal, Every Yojna

![Status](https://img.shields.io/badge/status-demo%20project-orange)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-7952B3?logo=bootstrap&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-r128-black?logo=three.js&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-8-4479A1?logo=mysql&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-green)

**Yojna Mitra** is a citizen-services web portal where people can discover government schemes (yojnas), check the documents they need, pay utility bills, keep their documents in one place and stay updated with notifications, in **English, हिन्दी and ગુજરાતી**.

> ⚠️ **Demo project.** This is **not** an official government system. Scheme entries are sample data, payments are simulated (no real money moves) and the Aadhaar/OTP flow is a mock. Do not enter real Aadhaar numbers, passwords or sensitive documents.

---

## 📑 Table of Contents
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Database Setup (MySQL)](#-database-setup-mysql)
- [Database Schema](#-database-schema)
- [How Data Is Stored Right Now](#-how-data-is-stored-right-now)
- [Security Notes](#-security-notes)
- [Roadmap](#-roadmap)
- [Contributing](#-contributing)
- [License](#-license)
- [Author](#-author)

---

## ✨ Features

| Module | What it does |
|---|---|
| 🏛️ **Scheme Explorer** | Browse and search schemes by text, category (Education, Agriculture, Health, Housing, etc.) and audience (Farmers, Senior citizens, Women, Students). Each scheme opens in a detail window with a link to its official site. |
| 🔖 **Save & Recent** | Bookmark schemes and see the five most recently viewed ones. |
| 💡 **Bill Payments (demo)** | Electricity, Gas and Water bills with provider, consumer number, amount and method (UPI / Net banking / Card). Payment history with a printable **PDF receipt**. |
| 🪪 **My Documents (vault)** | Aadhaar-linked document vault with consent step and OTP screen (simulated). Stores only the last 4 digits. Users can also add 10th / 12th marksheets, degree and passport details with an optional scan. |
| 📂 **Document Centre** | Upload PDF / JPG / PNG files by category (Aadhaar, PAN, Voter ID, Income, Caste, Residence certificates, Bank passbook, Educational certificates, Photograph), with preview, download and delete. |
| 🔔 **Notifications** | Announcements about new schemes and reminders. |
| 🌐 **Multilingual UI** | English, Hindi and Gujarati; the choice is remembered. |
| 🎙️ **Voice search** | Microphone button in the hero search box. |
| 🌗 **Light / Dark mode** | Follows the system preference and can be switched manually. |
| ♿ **Accessibility mode** | One-click accessibility toggle, ARIA labels and live regions. |
| 🎨 **Animated visuals** | Waving Indian flag, Ashoka Chakra orbit and a Three.js animated background. |
| ❓ **FAQ** | Accordion with common questions. |

---

## 🛠 Tech Stack

- **Front-end:** HTML5, CSS3, vanilla JavaScript (ES6+)
- **UI framework:** [Bootstrap 5.3.3](https://getbootstrap.com/) + Bootstrap Icons
- **3D / graphics:** [Three.js r128](https://threejs.org/) and inline SVG
- **Database (schema provided):** MySQL 8 / MariaDB 10.4+
- **Storage today:** browser `localStorage` (no back-end yet)

---

## 📁 Project Structure

```
yojna-mitra/
├── index.html            # Page markup, modals and sections
├── styles.css            # Theme, layout, dark mode, animations
├── script.js             # App logic: schemes, bills, documents, auth, i18n, 3D scene
├── database/
│   └── yojna_mitra.sql   # MySQL schema + seed data
├── README.md
├── LICENSE
└── .gitignore
```

> Put `yojna_mitra.sql` inside a `database/` folder before pushing, or update the path above.

---

## 🚀 Getting Started

No build step or installation is needed.

```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/yojna-mitra.git
cd yojna-mitra

# 2. Open the site
#    Option A: double-click index.html
#    Option B: serve it locally (recommended)
python -m http.server 8000
#    then visit http://localhost:8000
```

An internet connection is required the first time because Bootstrap, Bootstrap Icons and Three.js load from CDNs.

### 🌍 Host on GitHub Pages
1. Push the project to GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then **Save**.
4. Your site will be live at `https://<your-username>.github.io/yojna-mitra/`.

---

## 🗄 Database Setup (MySQL)

```bash
mysql -u root -p < database/yojna_mitra.sql
```

This creates the `yojna_mitra` database (utf8mb4), all tables, and the seed data (3 languages, 10 categories, 5 sample schemes with Hindi and Gujarati names, utility providers, document types and notifications).

Example query – search schemes in Hindi for farmers:

```sql
SELECT s.id, COALESCE(t.name, s.name) AS display_name, c.name AS category, s.is_verified
FROM schemes s
JOIN categories c ON c.id = s.category_id
LEFT JOIN scheme_translations t ON t.scheme_id = s.id AND t.lang_code = 'hi'
WHERE s.audience = 'farmer'
  AND MATCH(s.name, s.description) AGAINST ('income support' IN NATURAL LANGUAGE MODE);
```

---

## 🧩 Database Schema

| Area | Tables |
|---|---|
| Users & language | `languages`, `users` |
| Schemes | `categories`, `schemes`, `scheme_translations`, `saved_schemes`, `recent_schemes` |
| Payments | `utilities`, `utility_providers`, `payments` |
| Documents | `document_types`, `uploaded_documents`, `aadhaar_links`, `vault_documents`, `manual_documents` |
| Notifications | `notifications` |

Design highlights: foreign keys with cascading deletes, `CHECK` constraints (mobile number, consumer number, amount, 2 MB file limit), a `FULLTEXT` index for scheme search, translations kept in a separate table, and an `is_verified` flag so a scheme is only marked verified after checking its official site.

---

## 💾 How Data Is Stored Right Now

The current front-end keeps everything in the browser's `localStorage` (users, session, saved and recent schemes, payments, documents, vault and notifications). The SQL file is the **target schema** that mirrors this data for when a back-end (PHP, Node.js, Django, etc.) is added. Clearing browser data removes all saved information.

---

## 🔐 Security Notes

This is a learning project. Before using it for anything real:

- Passwords are only Base64-encoded in the demo. Base64 is **not** encryption. Use **bcrypt or Argon2** on a server (the SQL schema already expects `password_hash`).
- Never store a full Aadhaar number or raw OTPs. The schema stores the **last 4 digits only**.
- Move uploaded files to server or object storage, validate type and size on the server, and store only the path.
- Add HTTPS, input validation, rate limiting and CSRF protection on the server.
- Use a real, certified payment gateway for payments.

---

## 🗺 Roadmap

- [ ] Back-end API (authentication, schemes, payments, documents)
- [ ] Connect the front-end to the MySQL database
- [ ] Admin panel to add and update yojnas, rules and required documents
- [ ] Verify scheme data against official sources and set `is_verified`
- [ ] Eligibility checker and per-scheme document checklist
- [ ] Real notifications (email / SMS / push)
- [ ] Offline support (PWA)

---

## 🤝 Contributing

Contributions are welcome.

1. Fork the repository
2. Create a branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m "Add your feature"`
4. Push the branch: `git push origin feature/your-feature`
5. Open a Pull Request

---

## 📄 License

Released under the [MIT License](LICENSE).

## 👤 Author

**Your Name** – B.Sc (CA & IT)
GitHub: [@your-username](https://github.com/your-username)

---

⭐ If you find this project useful, please give it a star!
