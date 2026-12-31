# Job Application Tracker

A React-based web application to manage and track job applications in one place.

## Features

- Login and protected routes
- Dashboard with application statistics
- Add, edit and delete applications
- Track application status (Applied, Interview, Offer, Rejected)
- Search, filter and sort applications
- Application details and notes timeline
- Explore live remote job listings
- Save jobs to the tracker
- LocalStorage data persistence
- Responsive user interface

## Technologies Used

- React.js
- JavaScript
- Tailwind CSS
- React Router DOM
- Context API
- LocalStorage
- Remotive Jobs API
- Vite

## Component Structure

```text
src/
├── components/
│   ├── ApplicationCard.jsx
│   ├── ConfirmModal.jsx
│   ├── EmptyState.jsx
│   ├── FormField.jsx
│   ├── Header.jsx
│   ├── JobCard.jsx
│   ├── ProtectedRoute.jsx
│   ├── Sidebar.jsx
│   ├── StatCard.jsx
│   └── StatusBadge.jsx
├── context/
│   └── ApplicationContext.jsx
├── hooks/
│   └── useLocalStorage.js
├── pages/
│   ├── Login.jsx
│   ├── Dashboard.jsx
│   ├── Applications.jsx
│   ├── AddApplication.jsx
│   ├── EditApplication.jsx
│   ├── ApplicationDetail.jsx
│   └── ExploreJobs.jsx
├── App.jsx
└── main.jsx
```

## Installation

```bash
npm install
npm run dev
```
## Screenshots

![Dashboard Screenshot](screenshots/dashboard.png)

## Live Demo

https://job-application-tracker-swart-one.vercel.app/
## GitHub Repository

https://github.com/sa70622/job-application-tracker