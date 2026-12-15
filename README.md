# Deal Sahi Hai

A lightweight, full-stack Amazon price tracker built as a demonstration project and starter boilerplate. Users can register, sign in to their personal dashboard, add Amazon product links to monitor, and track updated prices fetched periodically by an asynchronous Python web scraper.

![React](https://img.shields.io/badge/Frontend-React%20%2B%20Vite%20%2B%20Bootstrap-61DAFB?logo=react&logoColor=white)
![Express](https://img.shields.io/badge/Backend-Express.js-000000?logo=express&logoColor=white)
![MySQL](https://img.shields.io/badge/Database-MySQL%20%2B%20Sequelize-4479A1?logo=mysql&logoColor=white)
![Python](https://img.shields.io/badge/Scraper-Python%20(Async)-3776AB?logo=python&logoColor=white)
![Auth](https://img.shields.io/badge/Auth-JWT-000000?logo=jsonwebtokens&logoColor=white)

> **Note:** This repository is a minimal demo intended for learning or use as boilerplate. It relies on web scraping for simplicity—if you are building a serious or production price tracker, use an official Amazon API (such as the **Amazon Creators API**) instead of scraping. See [Known Limitations](#known-limitations--scaling-considerations) for details.

---

## Demo

A walkthrough recording is included in the repository: [`screen_recording.mp4`](./screen_recording.mp4)

---

## Features

- **JWT Authentication:** Full registration, login, logout, auth-status verification, and account management flows.
- **Product Dashboard:** View tracked Amazon products, compare original vs. current prices, and submit new Amazon URLs (with built-in URL validation and ASIN extraction).
- **Scheduled Async Price Scraping:** A non-blocking Python script (`scraper/main.py`) fetches current prices in configurable batches and updates MySQL.
- **Minimal Two-Table Schema:** Uses only `User` and `Product` Sequelize models to keep the architecture simple and easy to extend.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | React.js, Vite, Bootstrap |
| **Backend** | Node.js, Express.js |
| **Database & ORM** | MySQL, Sequelize |
| **Authentication** | JSON Web Tokens (JWT) |
| **Price Scraper** | Python (Async / Non-blocking web scraping) |

---

## Project Structure

```text
deal-sahi-hai/
├── screen_recording.mp4        # Demo walkthrough video
├── backend/                    # Express.js REST API + Sequelize ORM
│   ├── .env.example            # Environment variable template
│   ├── db.js                   # MySQL / Sequelize connection
│   ├── index.js                # Server entry point
│   ├── controllers/            # Request handlers (account, auth-status, dashboard, login, logout, register)
│   ├── middlewares/
│   │   └── auth.js             # JWT verification middleware
│   ├── models/
│   │   ├── Product.js          # Tracked product schema
│   │   └── User.js             # User schema
│   ├── routes/                 # Route definitions mirroring controllers
│   └── utils/
│       ├── getAsin.js          # Extracts ASIN from Amazon product URLs
│       └── isValidUrl.js       # Validates submitted product URLs
├── frontend/                   # React + Vite + Bootstrap client
│   ├── public/favicon.png
│   └── src/
│       ├── assets/             # Static images (avatar, price_over_time)
│       ├── components/         # Navbar, Footer
│       ├── pages/              # Home, Register, Login, Logout, Dashboard, Account
│       └── utils/
│           └── isAuthenticated.js
└── scraper/                    # Scheduled Python async scraper
    ├── main.py                 # Batch price fetcher and DB updater
    └── requirements.txt        # Python dependencies
```

---

## Architecture & Database Schema

### How It Works

1. **Frontend (`frontend/`):** Users authenticate and manage tracked Amazon products through the React dashboard.
2. **Backend (`backend/`):** Express handles JWT auth (`middlewares/auth.js`), validates incoming product URLs (`utils/isValidUrl.js`), extracts the Amazon ASIN (`utils/getAsin.js`), and persists data via Sequelize.
3. **Scraper (`scraper/main.py`):** Executed on a recurring schedule via the host OS (`cron` on Linux/macOS or Task Scheduler on Windows). Each run reads a fixed batch of products from MySQL, scrapes their current prices asynchronously, and updates the database.

### Database Tables

Managed by Sequelize in `backend/models/`:

- **`User` (`User.js`):** Stores user account details and credentials for JWT authentication.
- **`Product` (`Product.js`):** Stores tracked product records, including `name`, `asin`, `url`, `original_price`, and `current_price`.

### Backend Modules / Routes

| Module | Purpose |
| :--- | :--- |
| `register` | Create a new user account |
| `login` | Authenticate user and issue JWT |
| `logout` | End the active user session |
| `auth-status` | Verify whether the current session/token is valid |
| `dashboard` | Fetch tracked products and add new Amazon products |
| `account` | View or manage user account details |

---

## Getting Started

### Prerequisites

- **Node.js** (v18+ recommended) and **npm**
- **MySQL** server running locally or remotely
- **Python** (v3.9+ recommended) and **pip**

### 1. Clone the Repository

```bash
git clone [https://github.com/abhaywritescode/deal-sahi-hai.git](https://github.com/abhaywritescode/deal-sahi-hai.git)
cd deal-sahi-hai
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Copy `.env.example` to `.env` and fill in your MySQL credentials, server port, and JWT secret:

```bash
# Linux / macOS
cp .env.example .env

# Windows (Command Prompt)
copy .env.example .env
```

Start the Express server:

```bash
node index.js
# or, if configured in package.json: npm run dev / npm start
```

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

### 4. Python Scraper Setup

```bash
cd scraper
python -m venv venv

# Activate virtual environment:
# Linux / macOS:
source venv/bin/activate
# Windows:
venv\Scripts\activate

pip install -r requirements.txt
```

Run a manual test to confirm database connectivity and scraping:

```bash
python main.py
```

### 5. Scheduling the Price Scraper

Schedule `scraper/main.py` to run a few times a day depending on your operating system:

**Linux / macOS (`cron`)**

Open your crontab (`crontab -e`) and add a recurring entry (for example, every 6 hours):

```cron
0 */6 * * * /path/to/deal-sahi-hai/scraper/venv/bin/python /path/to/deal-sahi-hai/scraper/main.py >> /path/to/scraper.log 2>&1
```

**Windows (Task Scheduler)**

1. Open **Task Scheduler** and click **Create Basic Task**.
2. Set a daily trigger and configure it to repeat every few hours (e.g., every 6 hours).
3. Choose **Start a Program**:
   - **Program/script:** `C:\path\to\deal-sahi-hai\scraper\venv\Scripts\python.exe`
   - **Add arguments:** `C:\path\to\deal-sahi-hai\scraper\main.py`

---

## Known Limitations & Scaling Considerations

Deploying this architecture at large scale introduces several bottlenecks that would need to be addressed:

- **Prefer Official Amazon APIs for Serious Projects:** Web scraping is fine for a small demo, but if you are serious about running this in production, replace the scraper with an official Amazon API—specifically the **Amazon Creators API** (the successor to PA-API 5 for approved Amazon Associates) or the **Selling Partner API (SP-API)** if you are a registered seller. Official APIs provide structured pricing data, predictable rate limits, and compliance with Amazon's Terms of Service without constantly fighting CAPTCHAs or broken HTML parsers. *(Note: official Amazon APIs carry eligibility requirements, such as an active Associates account with qualifying sales.)*
- **Rate Limiting & Anti-Bot Countermeasures:** If you continue using web scraping at volume, Amazon will quickly trigger CAPTCHAs and IP blocks. Production scraping requires strict rate limiting, request throttling/backoff, rotating headers, and proxy management.
- **Database Write Contention:** Direct batch updates from a cron script do not scale smoothly across thousands of tracked items. Introducing a message queue and worker pipeline—such as **Redis** with batched writes—decouples price fetching from database I/O and prevents overload.
- **Scraper Fragility:** Direct HTML parsing can break whenever Amazon changes its page DOM.

---

## Roadmap

Planned or suggested extensions if you use this project as boilerplate:

- [ ] **Official Amazon API Integration:** Replace the HTML scraper with the Amazon Creators API (or another official/managed product data API) for reliable production pricing data.
- [ ] **Email Price-Drop Alerts:** Send scheduled or threshold-based email notifications when a product's current price drops below its original or target price.
- [ ] **Price History Tracking:** Introduce a `PriceHistory` table to store timestamped price snapshots instead of overwriting only `current_price`, powering interactive price-over-time charts.
- [ ] **Trend Analysis & Price Forecasting:** Apply statistical analysis and regression models to historical price data to identify genuine deals and predict future price drops.
- [ ] **Redis-Backed Job Queue:** Replace OS-scheduled direct DB writes with queued jobs, rate limits, and batched writes.

---

## Disclaimer

This project is built solely for educational and demonstration purposes. Automated web scraping may violate Amazon's Terms of Service. For any serious or production deployment, use official Amazon APIs (such as the Amazon Creators API or Selling Partner API) and comply with all platform policies.