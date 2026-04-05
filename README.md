# Client Lead Management System (Mini CRM) 🚀
**Full Stack Web Development - Task 2 | Future Interns (2026)**

## 📋 Project Overview
This project is a functional **Mini CRM** built to bridge the gap between a website's contact form and a business's internal operations. It allows small businesses and freelancers to capture, track, and convert leads into clients through a centralized, secure dashboard.

### The Objective
To move beyond simple form submissions and create a system where data is actionable. This tool helps business owners answer: *How many new leads do we have? Who needs a follow-up? How many did we convert?*

---

## ✨ Key Features
* **Lead Capture:** Backend API to receive data from any website contact form.
* **Admin Dashboard:** A clean, professional UI to view all lead details (Name, Email, Source).
* **Pipeline Management:** Update lead status dynamically: `New` ➡️ `Contacted` ➡️ `Converted`.
* **Interaction Logs:** Add and store follow-up notes for every lead to keep track of conversations.
* **Secure Access:** Simple admin login to protect sensitive client data.
* **Time Tracking:** Automatic timestamps for when a lead was created.

---

## 🛠️ Tech Stack
* **Frontend:** React.js (or HTML5/CSS3/JavaScript)
* **Backend:** Node.js & Express.js
* **Database:** MongoDB (via Mongoose) / MySQL
* **API Testing:** Postman
* **Version Control:** Git & GitHub

---

## 🚀 Setup & Installation

1.  **Clone the Repository:**
    ```bash
    git clone [https://github.com/YOUR_USERNAME/mini-crm.git](https://github.com/YOUR_USERNAME/mini-crm.git)
    cd mini-crm
    ```

2.  **Server Setup:**
    ```bash
    cd server
    npm install
    # Create a .env file with your DB_URL and PORT
    npm start
    ```

3.  **Client Setup:**
    ```bash
    cd ../client
    npm install
    npm start
    ```

---

## 📂 Project Structure
```text
├── client/           # Frontend (React/HTML)
│   ├── src/          # Components and Pages
├── server/           # Backend (Node/Express)
│   ├── models/       # Lead & Admin Schemas
│   ├── routes/       # API endpoints (GET, POST, PATCH)
│   └── server.js     # Entry point
└── README.md
