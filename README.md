<img width="1716" height="690" alt="Pasted image (2)" src="https://github.com/user-attachments/assets/70cf2ea0-e771-43e6-ab70-a8d0cc51d160" />

<img width="1716" height="690" alt="Pasted image (3)" src="https://github.com/user-attachments/assets/04cc2231-b07d-434d-84b0-8b841dd2537f" />

# Gym Management System – Backend (Lab 03)

This project is a **Node.js + Express + MongoDB** backend API for a Gym Management System, developed as part of **CSE 4540 Web Programming Lab 03**.

## Features

* User Management (CRUD)
* Trainer Management (CRUD)
* Workout Management (CRUD)
* Workout Scheduling (only for **premium** and **elite** users)
* Query filtering for users and trainers
* MongoDB Atlas integration
* Sample seed data (minimum 5 records per schema)

## Technologies Used

* Node.js
* Express.js
* MongoDB (Mongoose)
* dotenv
* Postman (for API testing)

## How to Run the Project

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file:

```env
PORT=5000
mongodb+srv://limassoubello_db_user:<db_password>@cluster0.jjq7cac.mongodb.net/
```

3. Seed the database:

```bash
npm run seed
```

4. Start the server:

```bash
npm run dev
```

Server will run at:

```
http://localhost:5000
```

## API Endpoints (Examples)

* `GET /api/users`
* `GET /api/trainers`
* `GET /api/workouts`
* `POST /api/workouts/schedule`

## Postman Collection

The Postman collection for all API endpoints is included in the repository.

## Author

**Name:** Limassou Haman Bello
**ID:** 220041158
