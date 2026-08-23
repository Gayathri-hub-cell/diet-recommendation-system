# 🥗 Diet Recommendation System

![Node.js](https://img.shields.io/badge/Node.js-Backend-339933?logo=nodedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-TypeORM-3178C6?logo=typescript&logoColor=white)
![Python](https://img.shields.io/badge/Python-Streamlit-3776AB?logo=python&logoColor=white)
![Groq](https://img.shields.io/badge/LLM-Groq%20%2B%20LangChain-F55036)
![MySQL](https://img.shields.io/badge/Database-MySQL-4479A1?logo=mysql&logoColor=white)
![Power BI](https://img.shields.io/badge/Dashboard-Power%20BI-F2C811?logo=powerbi&logoColor=black)

A **full-stack Diet Recommendation System** that provides personalized diet suggestions based on user inputs. It pairs a secure Node.js/TypeScript backend with a Streamlit frontend, uses an LLM (Groq + LangChain) to generate recommendations, stores users in MySQL, and includes a Power BI dashboard for analytics.

---

## 📌 Project Overview

The Diet Recommendation System allows users to:
- Sign up and log in
- Fill out a diet-related form
- Receive personalized, LLM-generated diet recommendations
- Store and manage user data in a MySQL database

The project is structured with:
- **Backend** — server logic, authentication, and database interactions (Node.js + TypeScript + Express + TypeORM)
- **Frontend** — user interface built with Streamlit (Python), calling the backend API and the Groq LLM
- **Database** — MySQL schema (`Database/database.sql`)
- **Dashboard** — Power BI report (`Dashboard/`) for analytics

---

## 🛠️ Tech Stack

| Layer | Technologies |
|---|---|
| **Backend** | Node.js, TypeScript, Express, TypeORM, JWT, bcrypt |
| **Frontend** | Python, Streamlit, LangChain, Groq |
| **Database** | MySQL |
| **Dashboard** | Power BI |
| **Tooling** | VS Code, MySQL Workbench |

---

## 📂 Project Structure

```
Diet-Recommendation-Project/
│
├── Backend/                  # Node.js + TypeScript API
│   ├── src/
│   │   ├── config/database.ts    # TypeORM data source (env-driven)
│   │   ├── controller/           # Route handlers
│   │   ├── entity/               # TypeORM entities
│   │   ├── services/             # Business logic
│   │   ├── index.ts              # Express app
│   │   └── main.ts               # Entry point
│   ├── .env.example              # Copy to .env and fill in
│   ├── package.json
│   └── tsconfig.json
│
├── Frontend/                 # Streamlit app
│   ├── app.py
│   ├── images/
│   ├── requirements.txt
│   └── .env.example              # Copy to .env and fill in
│
├── Database/
│   └── database.sql              # MySQL schema
│
├── Dashboard/
│   └── Diet Recommendaton System.pbix   # Power BI report
│
└── README.md
```

---

## 🔐 Environment Variables

Secrets are **not** committed. Each part reads its config from a local `.env` file (git-ignored). Copy the provided templates and fill in your own values:

```bash
cp Backend/.env.example Backend/.env      # set DB_HOST, DB_USER, DB_PASSWORD, DB_NAME
cp Frontend/.env.example Frontend/.env     # set GROQ_API_KEY  (https://console.groq.com/keys)
```

---

## ⚙️ Prerequisites

- Node.js and npm
- Python 3.8+
- MySQL Server (and MySQL Workbench)

---

## ▶️ How to Run

### 1. Database
Create the schema in MySQL (via Workbench or CLI):
```bash
mysql -u root -p < Database/database.sql
```

### 2. Backend
```bash
cd Backend
npm install
cp .env.example .env      # then edit .env with your MySQL credentials
npm run dev               # starts the API on http://localhost:3001
```
Tables are created/updated automatically on first run (TypeORM `synchronize`).

### 3. Frontend
```bash
cd Frontend
pip install -r requirements.txt
cp .env.example .env      # then add your GROQ_API_KEY
streamlit run app.py      # opens in your browser
```

---

## 👤 User Flow

1. User opens the app in the browser
2. User signs up or logs in (stored in MySQL)
3. User is redirected to the diet form
4. User submits diet-related details
5. The system generates and displays personalized diet recommendations

---

## ✅ Features

- User authentication (login & signup)
- Form-based user input
- LLM-generated personalized diet recommendations
- Backend–frontend integration over a REST API
- Persistent storage in MySQL
- Power BI analytics dashboard

---

## 🚀 Future Enhancements

- Nutrition charts and calorie tracking
- Improved UI/UX
- Admin dashboard
- Cloud deployment
- Hash passwords at rest and verify with bcrypt end-to-end

---

## 🙌 Authors

- Maharsh Shah
- Gayathri Narayanan
- Hency Babariya
- Kamalika Bharathi
- Dimple Vincia Selet
