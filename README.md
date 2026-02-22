# Expert Session Booking System

A full-stack web app where users can browse experts, book time slots, and view their bookings. Slots update in real-time using Socket.io.

## Tech Stack

- **Frontend**: React (Vite) + React Router + Axios + Socket.io Client
- **Backend**: Node.js + Express + MongoDB + Socket.io

## Features

- **Expert Listing** — search by name, filter by category, pagination
- **Expert Detail** — view available time slots grouped by date
- **Real-Time Updates** — slots update live when someone else books
- **Booking Form** — name, email, phone, notes with validation
- **Double Booking Prevention** — atomic MongoDB update prevents race conditions
- **My Bookings** — look up your bookings by email, see status (pending/confirmed/completed)

## How to Run

### 1. Make sure MongoDB is running locally

### 2. Setup Backend

```bash
cd server
npm install
node seed.js       # seeds the database with sample experts
node index.js      # starts backend on port 5000
```

### 3. Setup Frontend

```bash
cd client
npm install
npm run dev        # starts frontend on port 5173
```

### 4. Open the app

Go to `http://localhost:5173` in your browser.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/experts | List experts (supports `search`, `category`, `page`, `limit`) |
| GET | /api/experts/:id | Get single expert with available slots |
| POST | /api/bookings | Create a booking |
| PATCH | /api/bookings/:id/status | Update booking status |
| GET | /api/bookings?email= | Get bookings by email |

## Folder Structure

```
├── server/
│   ├── index.js
│   ├── seed.js
│   ├── .env
│   ├── models/
│   │   ├── Expert.js
│   │   └── Booking.js
│   ├── controllers/
│   │   ├── expertController.js
│   │   └── bookingController.js
│   └── routes/
│       ├── expertRoutes.js
│       └── bookingRoutes.js
└── client/
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── index.css
        └── pages/
            ├── ExpertList.jsx
            ├── ExpertDetail.jsx
            ├── BookingPage.jsx
            └── MyBookings.jsx
```

## Environment Variables

Create a `.env` file in the `server/` folder:

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/expert-booking
```
