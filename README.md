<div align="center">

# 🛠️ easyITsolutions — IT Service Manager

**A clean, full-stack IT service & repair shop management portal built with Spring Boot and React.**

[![Java](https://img.shields.io/badge/Java-17-orange?logo=openjdk&logoColor=white)](https://adoptium.net/)
[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.3.5-6DB33F?logo=springboot&logoColor=white)](https://spring.io/projects/spring-boot)
[![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4.0-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

</div>

---

## ✨ Overview

**easyITsolutions — IT Service Manager** is a web application for managing IT repair and service operations—from customer intake and device tracking to service workflows and payments.

### Current Features (Phase 1)
- 🔐 **Session-Based Owner Authentication** — Spring Security (`BCrypt` password hashing + HTTP session cookies) protecting all `/api/**` endpoints.
- 🖥️ **Responsive Admin Portal** — Clean login screen and dashboard shell built with React, Tailwind CSS, and Lucide icons.
- 🗄️ **Persistent MySQL Storage** — Uses **MySQL 8** for accounts and application data.
- 👤 **Real Account Registration** — Users create persisted accounts; passwords are stored with BCrypt.

---

## 🧱 Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 18, Vite 5, Tailwind CSS v4, Lucide React |
| **Backend** | Java 17, Spring Boot 3.3.5 (Web, Data JPA, Security, Validation) |
| **Database** | MySQL 8 (`mysql-connector-j`) |
| **Build Tools** | Maven Wrapper (`mvnw` / `mvnw.cmd`), npm |

---

## 📁 Project Structure

```text
it-service-manager/
├── backend/
│   ├── src/main/java/com/itsm/
│   │   ├── Admin.java               # Admin JPA entity
│   │   ├── AdminRepository.java     # Spring Data JPA repository
│   │   ├── AuthController.java      # /api/auth/* REST endpoints
│   │   ├── ItsmApplication.java     # Spring Boot entry point
│   │   └── SecurityConfig.java      # Security filter chain & user authentication
│   ├── src/main/resources/
│   │   └── application.properties   # App, DB, and default admin configuration
│   ├── mvnw / mvnw.cmd              # Maven Wrapper scripts
│   └── pom.xml
├── frontend/
│   ├── src/
│   │   ├── App.jsx                  # Login & Dashboard shell UI
│   │   ├── api.js                   # Fetch wrapper with cookie credentials & 401 handling
│   │   ├── index.css                # Tailwind CSS entry
│   │   └── main.jsx                 # React root mount
│   ├── index.html
│   ├── package.json
│   └── vite.config.js               # Vite dev server + /api -> :8080 proxy
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- **JDK 17+**
- **Node.js 18+** & **npm**
- *(Optional)* **MySQL 8** if switching from the default in-memory H2 database

### 1. Clone the Repository
```bash
git clone https://github.com/rogd2006-del/itservicemanager.git
cd itservicemanager
```

### 2. Run the Backend (Port `8080`)

Using the included Maven Wrapper:

**Windows (PowerShell):**
```powershell
cd backend
.\mvnw.cmd spring-boot:run
```

**macOS / Linux:**
```bash
cd backend
./mvnw spring-boot:run
```

### 3. Run the Frontend (Port `5173`)

In a new terminal:
```bash
cd frontend
npm install
npm run dev
```

Open **http://localhost:5173/** in your browser. Vite automatically proxies `/api` requests to `http://localhost:8080`.

---

## 🔑 Account Access

No demo account is seeded. Open the application and select **Create an account** to register a real owner account.

Passwords must contain at least 8 characters and are stored as BCrypt hashes in MySQL.

---

## 🔌 API Endpoints

| Method | Endpoint | Auth Required | Description |
| :--- | :--- | :---: | :--- |
| `POST` | `/api/auth/register` | No | Creates an owner account with `{ email, password }` |
| `POST` | `/api/auth/login` | No | Authenticates an owner and sets a session cookie |
| `GET` | `/api/auth/me` | Yes | Returns the currently authenticated user's `{ email }` |
| `POST` | `/api/auth/logout` | Yes | Invalidates the current HTTP session |

---

## 🗺️ Roadmap

- [x] **Phase 1:** Project setup, owner login, session security, and responsive dashboard shell
- [ ] **Phase 2:** Customer & device intake management (including customer blacklisting)
- [ ] **Phase 3:** Repair tracking, service status workflows, and payment records
- [ ] **Phase 4:** Live dashboard statistics & reporting
