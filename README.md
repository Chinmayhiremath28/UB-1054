# UB-1054

## 📌 Project Description

**CivicTrack** is a Citizen Issue Reporting & Transparency Portal that allows residents to report civic infrastructure problems such as potholes, garbage, broken streetlights, water leaks, and traffic issues directly from their browser.

Every reported issue is publicly tracked in real-time on a live map and dashboard — from the moment it is reported until it is fully resolved by authorities.

---

## 🚀 Features

- 📋 **Issue Submission Form** — Report problems with category selection, description, and interactive map location picker
- 🗺️ **Live Issue Map** — View all reported issues as color-coded markers on an OpenStreetMap (Red = Reported, Yellow = In Progress, Green = Resolved)
- 📊 **Real-time Dashboard** — See total issue counts, resolution progress, and filter issues by category or status
- 🔄 **Status Updates** — Update any issue's status (Reported → In Progress → Resolved) directly from the dashboard
- ⚡ **Live Sync** — All data updates instantly across all pages using Firebase Realtime Database listeners
- 📍 **Click-to-Pin Map** — Users click on a Leaflet map to precisely pin the location of an issue

---

## 🛠️ Tech Stack

- **React** (with Vite) — Frontend framework
- **Tailwind CSS** — Utility-first styling
- **Firebase Realtime Database** — Cloud data storage and real-time sync
- **Leaflet.js** — Interactive maps
- **OpenStreetMap** — Free map tile provider
- **React Router DOM** — Client-side routing

---

## 📂 Project Setup Instructions

### 1️⃣ Clone the repository

```bash
git clone https://github.com/Chinmayhiremath28/UB-1054.git
cd UB-1054
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Configure Firebase

1. Go to [https://console.firebase.google.com](https://console.firebase.google.com)
2. Create a new project and register a Web App
3. Enable **Realtime Database** and set it to **test mode**
4. Open `src/lib/firebase.js` and replace the placeholder values with your Firebase config:

```js
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID",
  databaseURL: "https://YOUR_PROJECT_ID-default-rtdb.firebaseio.com"
}
```

### 4️⃣ Run the development server

```bash
npm run dev
```

### 5️⃣ Open in browser

```
http://localhost:5173
```

---

## 📁 Project Structure

```
UB-1054/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── lib/
    │   ├── firebase.js          # Firebase configuration
    │   └── issuesService.js     # Realtime Database CRUD operations
    ├── components/
    │   ├── LocationPicker.jsx   # Leaflet map with click-to-pin
    │   ├── IssueCard.jsx        # Issue card with inline status update
    │   ├── StatusBadge.jsx      # Color-coded status indicator
    │   └── CategoryBadge.jsx    # Category chip with icon
    └── pages/
        ├── ReportPage.jsx       # Issue submission form
        ├── Dashboard.jsx        # Stats, filters, and issue list
        └── MapPage.jsx          # Full map with color-coded markers
```

---

## 🗄️ Database Schema

Each issue stored in Firebase Realtime Database under `/issues`:

| Field | Type | Description |
|---|---|---|
| `category` | String | Garbage / Pothole / Streetlight / Water Leak / Traffic |
| `description` | String | User-written description of the issue |
| `latitude` | Number | Decimal latitude from map click |
| `longitude` | Number | Decimal longitude from map click |
| `status` | String | Reported / In Progress / Resolved |
| `createdAt` | Number | Unix timestamp in milliseconds |

---

## 🖥️ Pages Overview

| Route | Page | Description |
|---|---|---|
| `/` | Report | Submit a new civic issue |
| `/dashboard` | Dashboard | View stats and manage all issues |
| `/map` | Live Map | See all issues as map markers |

---

## 🔥 Firebase Rules (Development)

```json
{
  "rules": {
    ".read": true,
    ".write": true
  }
}
```

> ⚠️ For production, replace with proper authentication-based rules.

---

## 📦 NPM Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build locally
```

---

## 🙌 Acknowledgements

- [Firebase](https://firebase.google.com/) — Realtime Database
- [Leaflet.js](https://leafletjs.com/) — Interactive maps
- [OpenStreetMap](https://www.openstreetmap.org/) — Map tiles
- [Tailwind CSS](https://tailwindcss.com/) — Styling framework
- [Vite](https://vitejs.dev/) — Build tool