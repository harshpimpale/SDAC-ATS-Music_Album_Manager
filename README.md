# SDAC Music Albums - MERN Stack Application

A full-stack MERN (MongoDB, Express.js, React, Node.js) application for managing music albums.

## 📁 Project Structure

```
SDAC PROJECT/
├── backend/          # Express.js REST API
│   ├── controllers/  # Route controllers
│   ├── db/           # Database connection
│   ├── models/       # Mongoose models
│   ├── routes/       # API routes
│   └── server.js     # Entry point
├── frontend/         # React + Vite application
│   ├── public/       # Static assets
│   └── src/
│       ├── components/  # Reusable components
│       └── pages/       # Page components
└── README.md
```

## 🚀 Features

- **View all music albums** - Browse the complete collection
- **Add new albums** - Create new music album entries
- **Edit albums** - Update existing album information
- **Delete albums** - Remove albums from the collection

## 🛠️ Tech Stack

### Backend
- **Express.js** v5.1.0 - Web framework
- **MongoDB** with **Mongoose** v9.0.0 - Database & ODM
- **CORS** - Cross-origin resource sharing

### Frontend
- **React** v19.2.0 - UI library
- **Vite** v7.2.4 - Build tool & dev server
- **React Router DOM** v7.9.6 - Client-side routing
- **Axios** v1.13.2 - HTTP client
- **Bootstrap** v5.3.8 - CSS framework

## 📋 API Endpoints

| Method | Endpoint               | Description          |
|--------|------------------------|----------------------|
| GET    | `/api/musicAlbums`     | Get all albums       |
| POST   | `/api/musicAlbums`     | Add a new album      |
| GET    | `/api/musicAlbums/:id` | Get album by ID      |
| PATCH  | `/api/musicAlbums/:id` | Update album by ID   |
| DELETE | `/api/musicAlbums/:id` | Delete album by ID   |

## 📦 Music Album Schema

```javascript
{
  albumName: String,    // Required
  artist: String,       // Required
  releaseYear: Number,  // Required
  genre: String,        // Required
  coverImage: String    // Required (URL)
}
```

## 🏃‍♂️ Getting Started

### Prerequisites
- Node.js (v18 or higher recommended)
- MongoDB (local or Atlas connection)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd "SDAC PROJECT 30-11"
   ```

2. **Setup Backend**
   ```bash
   cd backend
   npm install
   ```

3. **Setup Frontend**
   ```bash
   cd frontend
   npm install
   ```

### Running the Application

1. **Start the Backend Server** (runs on port 3000)
   ```bash
   cd backend
   node server.js
   ```

2. **Start the Frontend Dev Server** (runs on port 5173)
   ```bash
   cd frontend
   npm run dev
   ```

3. Open your browser and navigate to `http://localhost:5173`

## 📝 Available Scripts

### Frontend
| Script         | Description                    |
|----------------|--------------------------------|
| `npm run dev`  | Start development server       |
| `npm run build`| Build for production           |
| `npm run lint` | Run ESLint                     |
| `npm run preview` | Preview production build    |

### Backend
| Script         | Description                    |
|----------------|--------------------------------|
| `node server.js` | Start the server             |

## 🔧 Configuration

- Backend server runs on **port 3000**
- Frontend dev server runs on **port 5173**
- Ensure MongoDB is running and connection string is configured in `backend/db/db.js`

## 📄 License

ISC

---

Made with ❤️ using the MERN Stack
