# LifeLink - Blood Donor Finder Platform

A full-stack MERN web application that connects blood donors with recipients.

## Tech Stack
- **Frontend**: React.js, React Router, Axios, React Toastify
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose)
- **Auth**: JWT (JSON Web Tokens)

## Project Structure
```
LifeLink-Blood-Donor-Finder/
├── backend/
│   ├── config/db.js
│   ├── middleware/auth.js, admin.js
│   ├── models/User.js, Donor.js, BloodRequest.js
│   ├── routes/auth.js, donors.js, requests.js, admin.js
│   ├── createAdmin.js
│   ├── server.js
│   └── .env
├── frontend/
│   ├── public/index.html
│   └── src/
│       ├── api/axios.js
│       ├── context/AuthContext.js
│       ├── components/Navbar, Footer
│       └── pages/Home, Login, Register, DonorSearch,
│               EmergencyRequests, Dashboard, DonorProfile, AdminDashboard
└── README.md
```

## Setup & Run

### Prerequisites
- Node.js (v16+)
- MongoDB (running locally on port 27017)

### Backend
```bash
cd backend
npm install
node createAdmin.js      # create admin account
npm run dev              # starts on http://localhost:5000
```

### Frontend
```bash
cd frontend
npm install
npm start                # starts on http://localhost:3000
```

## Default Admin Account
- **Email**: admin@lifelink.com
- **Password**: admin123

## API Endpoints

### Auth
| Method | Route | Description |
|--------|-------|-------------|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login |
| GET  | /api/auth/me | Get current user |

### Donors
| Method | Route | Description |
|--------|-------|-------------|
| GET  | /api/donors | Search donors (query: bloodGroup, city, available) |
| GET  | /api/donors/my | Get my donor profile |
| POST | /api/donors | Create donor profile |
| PUT  | /api/donors | Update donor profile |
| PATCH| /api/donors/availability | Toggle availability |

### Blood Requests
| Method | Route | Description |
|--------|-------|-------------|
| GET  | /api/requests | Get all pending requests |
| GET  | /api/requests/my | Get my requests |
| POST | /api/requests | Post a request |
| DELETE| /api/requests/:id | Delete own request |

### Admin (requires admin role)
| Method | Route | Description |
|--------|-------|-------------|
| GET  | /api/admin/stats | Dashboard statistics |
| GET  | /api/admin/users | All users |
| DELETE| /api/admin/users/:id | Delete user |
| GET  | /api/admin/requests | All requests |
| PATCH| /api/admin/requests/:id | Update request status |
| DELETE| /api/admin/requests/:id | Delete request |

## Features
- User registration & JWT authentication
- Donor profile creation and management
- Availability status toggle
- Donor search by blood group, city, availability
- Emergency blood request posting
- Admin dashboard with statistics
- Responsive design (mobile + desktop)
