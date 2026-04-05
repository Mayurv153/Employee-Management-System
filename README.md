# QuickEMS - Employee Management System 🚀

A modern, full-stack Employee Management System built using the **MERN** stack (MongoDB, Express.js, React.js, Node.js) and styled with **Tailwind CSS v4**.

![QuickEMS Dashboard Preview](https://via.placeholder.com/1200x600.png?text=QuickEMS+Admin+Dashboard)

---

## 🌟 Key Features

### 🛡️ Admin Panel
- **Dashboard Overview**: Track total employees, active departments, today's attendance, and pending leave requests at a glance.
- **Employee Management (CRUD)**: Easily add, edit, delete, and view comprehensive employee profiles.
- **Attendance Tracking**: View organization-wide daily check-ins and check-outs, including automated working hours calculations.
- **Leave Approvals**: Review, approve, or reject employee leave applications dynamically.
- **Payroll Manager**: Generate structured payslips automatically calculating net salary based on basic pay, allowances, and deductions.

### 👤 Employee Portal
- **Personal Dashboard**: A quick overview of the current month's attendance, pending leave requests, and latest payslip metrics.
- **Check-In/Out System**: Daily attendance marking system tracking exact hours logged.
- **Leave Applications**: Request CASUAL, SICK, or ANNUAL leaves with attached reasoning.
- **Payslip Access**: View and track monthly generated payslips.
- **Profile Customization**: Update personal bio and manage account passwords.

---

## 💻 Technology Stack

**Frontend:**
- React 19 (built with Vite 8)
- React Router DOM (Nested routing with protected routes)
- TailwindCSS v4
- Context API (State tracking for authentication)
- Axios, React Hot Toast, Lucide React (Icons)

**Backend:**
- Node.js & Express.js
- MongoDB & Mongoose (Fully operable with `mongodb-memory-server` out-of-the-box or standard MongoDB Atlas)
- JWT (JSON Web Tokens) & Cookie-Parser for secure, stateless Auth
- Bcrypt.js for encrypted password hashing

---

## 🚀 Getting Started Locally

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### 1. Clone the repository
```bash
git clone https://github.com/your-username/QuickEMS.git
cd QuickEMS
```

### 2. Backend Setup
```bash
# Navigate to the server folder
cd server

# Install dependencies
npm install

# Start the development server (runs on port 5000)
# Uses an in-memory MongoDB structure by default for smooth setups!
npm run dev
```
> **Note on Database**: By default, the app initializes an **in-memory MongoDB database** so you can run the app immediately without any MongoDB setup. Data will be lost upon server restart. To persist data, create a `.env` file in the `server` directory and add:
> `MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/ems`

### 3. Frontend Setup
Open a new terminal window:
```bash
# Navigate to the client folder
cd client

# Install dependencies
npm install

# Start the Vite development server
npm run dev
```

The application will be running on `http://localhost:5173/`.

---

## 🔐 Default Login Credentials

As the database is established (especially locally using the in-memory fallback), you can immediately test the flows by using/registering:

**Admin Access:**
- Can be registered via the `/api/auth/register` API route initially with `role: "ADMIN"`.
- *Example Admin:* `admin@ems.com` / `admin123`

**Employee Access:**
- Created securely by the Admin via the Dashboard UI.
- *Example Employee:* `johndoe@example.com` / `employee123`

---

## 🏗️ Folder Architecture

- `/client` : React frontend environment housing pages, components, assets, and global contexts.
- `/server` : Express backend environment containing Mongoose Models, API Controllers, Route dispatchers, and Auth Middleware.

---

## 🛡️ License
This project is open-source and free to use. Designed by Mayur's AI Assistant.
