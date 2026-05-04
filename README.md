# 🚀 Debales AI – Multi-Tenant AI Dashboard & Chat System

A full-stack **multi-tenant SaaS platform** where each project (tenant) has its own:

* AI-powered chat assistant 🤖
* Admin dashboard 📊
* Product integrations (Shopify, CRM, etc.) 🔗

Built using modern technologies like **Next.js, MongoDB, and Google Gemini AI**.

---

## ✨ Features

### 🧠 AI Chat System

* Context-aware AI responses using **Google Gemini**
* Supports conversation history
* Integration-aware fallback responses (Shopify, CRM data)

### 🏢 Multi-Tenant Architecture

* Each project has its own:

  * Users
  * Conversations
  * Dashboard
* Routes like:

  * `/techcorp/chat`
  * `/retailco/chat`

### 📊 Admin Dashboard

* Dynamic widgets from MongoDB config
* Stats cards:

  * Total Revenue 💰
  * Orders 📦
  * Users 👥
* Chart + table support
* Fully configurable per project

### 🔗 Integrations

* Shopify (orders, revenue)
* CRM (leads, conversions)
* Mock data supported for testing

### 🔐 Authentication

* Login system with role-based access:

  * Admin
  * Member

---

## 🛠 Tech Stack

**Frontend**

* Next.js (App Router)
* React
* Tailwind CSS
* Axios

**Backend**

* Node.js
* MongoDB + Mongoose

**AI**

* Google Generative AI (Gemini)

---

## 📁 Project Structure

```
app/
 ├── [slug]/
 │    ├── chat/
 │    ├── admin/
 │
 ├── api/
 │    ├── auth/
 │    ├── [slug]/
 │         ├── chat/
 │         ├── conversations/
 │         ├── messages/

lib/
 ├── models/
 ├── services/
 ├── ai.ts

components/
 ├── dashboard/
 │    ├── widgets/

scripts/
 ├── seed.ts
```

---

## ⚙️ Setup Instructions

### 1️⃣ Clone Repo

```bash
git clone https://github.com/Yashkadam1234/debales.git
cd debales-ai
```

---

### 2️⃣ Install Dependencies

```bash
npm install
```

---

### 3️⃣ Setup Environment Variables

Create `.env.local`:

```env
MONGODB_URI=mongodb://yashkadam:yashkadam123@ac-wqnerbe-shard-00-00.cyr3yk7.mongodb.net:27017,ac-wqnerbe-shard-00-01.cyr3yk7.mongodb.net:27017,ac-wqnerbe-shard-00-02.cyr3yk7.mongodb.net:27017/debales?ssl=true&replicaSet=atlas-9234qa-shard-0&authSource=admin&retryWrites=true&w=majority
GEMINI_API_KEY=AIzaSyAWJyhHrgPrlXGx7lkRzlZsiXaDjubIB8w

```

---

### 4️⃣ Run Seed Script

```bash
npx tsx scripts/seed.ts
```

This will create:

* TechCorp project
* RetailCo project
* Users
* Dashboard configs
* Mock integrations

---

### 5️⃣ Start Development Server

```bash
npm run dev
```

---

## 🔑 Demo Credentials

### TechCorp

* Admin: `admin@techcorp.com`
* Member: `member@techcorp.com`
* Password: `123456`

### RetailCo

* Admin: `admin@retailco.com`
* Member: `member@retailco.com`
* Password: `123456`

---

## 📊 Example Dashboard Widgets

* Total Conversations
* Active Users
* Total Revenue (₹ formatted)
* Orders

---

## 🧪 Key Fixes Implemented

* ✅ Fixed `totalRevenue` not displaying correctly
* ✅ Fixed double `request.json()` bug
* ✅ Fixed chat conversation filtering per project
* ✅ Fixed AI fallback using integrations
* ✅ Fixed sidebar conversation loading
* ✅ Fixed missing input bar in chat UI

---

## 🚀 Future Improvements

* Real-time charts (Recharts)
* JWT authentication
* Role-based permissions
* Live integrations (Shopify API)
* Deployment (Vercel + MongoDB Atlas)

---

## 🤝 Contributing

Pull requests are welcome. For major changes, open an issue first.

## 👨‍💻 Author

**Yash Kadam**
GitHub: https://github.com/Yashkadam1234

---
