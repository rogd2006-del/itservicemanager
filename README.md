# IT Service Manager

## Run locally
Requirements: JDK 17+, Maven, Node 18+, MySQL 8 (all free).

Backend (port 8080):
    cd backend
    export DB_USER=root DB_PASSWORD=yourpass ADMIN_EMAIL=you@example.com ADMIN_PASSWORD='StrongPass123!'
    mvn spring-boot:run
The database `itsm` and tables are created automatically; the owner account is seeded on first start.

Frontend (port 5173):
    cd frontend && npm install && npm run dev

## Status
Phase 1 done (setup, UI shell, owner login, session security). Phases 2-4 pending.
