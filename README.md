# Techgrova Global Multi-Page Web Application

A standalone, multi-page **Express + EJS + MySQL** web application and CMS with 100% locally hosted assets and zero external branding dependencies.

---

## Key Highlights

- **MySQL 8.0 Database**: Uses `mysql2/promise` with auto-initialized tables ([schema.sql](file:///c:/Users/anish/Downloads/ravi/config/schema.sql)) and automatic initial seeding ([seed.js](file:///c:/Users/anish/Downloads/ravi/config/seed.js)).
- **100% Local Assets**: All images, SVGs, icons, and fonts are stored locally in `public/assets/`.
- **Admin CMS Portal (`/admin`)**: Full multipage dashboard for managing Pages, Content Sections, FAQs, Navigation Menus, Media Library, Contact Leads, Site Settings, Users & Roles, and Audit Logs.
- **Simple, Clear Content**: Website copy, FAQs, and page profiles written in plain, easy-to-read English.

---

## Project Structure

```
ravi/
├── server.js                      # Express server, session & routes
├── package.json                   # Dependencies: express, ejs, mysql2, bcryptjs, multer
├── config/
│   ├── db.js                      # MySQL connection pool & schema initialization
│   ├── schema.sql                 # MySQL 8.0 table definitions
│   └── seed.js                    # Initial admin user, settings, FAQs, nav, & pages
├── models/                        # MySQL data-access models
├── controllers/                   # Website & Admin controllers
├── routes/                        # Public & Admin routes
├── data/                          # Default seed data (siteData, faqs, pagesData)
├── public/                        # Local assets, CSS, JS, and uploads
└── views/                         # Public & Admin EJS templates
```

---

## Page Routes

| Route | View Template | Description |
| :--- | :--- | :--- |
| **`/`** | `views/index.ejs` | Main homepage |
| **`/services`** | `views/services.ejs` | Software development services |
| **`/solutions`** | `views/solutions.ejs` | AI & cloud solutions |
| **`/hire`** | `views/hire.ejs` | Hire dedicated developers & teams |
| **`/startup-product-development`** | `views/startup-product-development.ejs` | Startup MVPs & product builds |
| **`/case-studies`** | `views/case-studies.ejs` | Client stories & results |
| **`/about`** | `views/about.ejs` | Company story, values & team |
| **`/contact`** | `views/contact.ejs` | Contact form & direct phone lines |
| **`/privacy-policy`** | `views/privacy-policy.ejs` | Privacy policy |
| **`/terms`** | `views/terms.ejs` | Terms of service |
| **`/admin`** | `views/admin/...` | Admin CMS portal |

---

## How to Run Locally

1. Configure your MySQL credentials in `.env` (see `.env.example`):
   ```env
   MYSQL_HOST=127.0.0.1
   MYSQL_PORT=3306
   MYSQL_USER=root
   MYSQL_PASSWORD=your_mysql_password
   MYSQL_DATABASE=techgrova_cms
   ```
2. Install dependencies and start the server:
   ```bash
   npm install
   npm start
   ```
3. Open **http://localhost:3000/** in your browser (or **http://localhost:3000/admin** for the CMS).
