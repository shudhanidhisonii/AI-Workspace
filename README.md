# AI Workspace - Full Stack Application

A modern, full-stack note-taking application with authentication, AI-powered features, and note sharing capabilities. Built with Next.js (frontend) and Express.js (backend).

## Project Overview

This project consists of two main parts:
- **Frontend**: Next.js application with React components and Tailwind CSS styling
- **Backend**: Express.js server with MongoDB for data persistence

## Quick Start

### Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v18+)
- **npm** or **yarn**
- **MongoDB** (local or cloud connection string)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Pablo
   ```

2. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install Frontend Dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

## Environment Variables

### Backend Configuration

Create a `.env` file in the `backend/` directory:

```env
# Server Port
PORT=5000

# MongoDB Connection String
MONGO_URI=mongodb://localhost:27017/notes-app
# For MongoDB Atlas:
# MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/notes-app?retryWrites=true&w=majority

# Google Generative AI Key (for AI features)
GOOGLE_API_KEY=your_google_generative_ai_key_here

# JWT Secret for authentication
JWT_SECRET=your_jwt_secret_key_here

# Optionally set environment
NODE_ENV=development
```

### Frontend Configuration

Create a `.env.local` file in the `frontend/` directory:

```env
# Backend API URL
NEXT_PUBLIC_API_URL=http://localhost:5000/api

# Optional: Add any other public environment variables
NEXT_PUBLIC_APP_NAME=Notes Application
```

**Note**: Only variables prefixed with `NEXT_PUBLIC_` are accessible in the browser. Use regular environment variables for sensitive data.

## Running the Application

### Development Mode

#### Terminal 1 - Backend Server

```bash
cd backend
npm run dev
```

The backend will start on `http://localhost:5000` (or your configured PORT)

#### Terminal 2 - Frontend Development Server

```bash
cd frontend
npm run dev
```

The frontend will start on `http://localhost:3000`

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Mode

#### Build and Start Backend

```bash
cd backend
npm start
```

#### Build and Start Frontend

```bash
cd frontend
npm run build
npm start
```

## API Endpoints

### Authentication Routes
- `POST /api/auth/signup` - Register a new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user

### Notes Routes
- `GET /api/notes` - Get all notes for authenticated user
- `POST /api/notes` - Create a new note
- `GET /api/notes/:id` - Get a specific note
- `PUT /api/notes/:id` - Update a note
- `DELETE /api/notes/:id` - Delete a note
- `GET /api/notes/shared/:sharedId` - Get a shared note

### AI Routes
- `POST /api/ai/generate` - Generate AI suggestions for notes
- `POST /api/ai/summarize` - Summarize note content

## Testing

### Backend Testing

Currently, the backend doesn't have automated tests configured. To add testing:

1. Install testing dependencies:
   ```bash
   cd backend
   npm install --save-dev jest supertest
   ```

2. Add test script to `backend/package.json`:
   ```json
   "scripts": {
     "test": "jest --detectOpenHandles",
     "test:watch": "jest --watch"
   }
   ```

3. Create test files in a `tests/` directory

### Frontend Testing

Currently, the frontend doesn't have automated tests configured. To add testing:

1. Install testing dependencies:
   ```bash
   cd frontend
   npm install --save-dev @testing-library/react @testing-library/jest-dom jest @babel/preset-react
   ```

2. Add test script to `frontend/package.json`:
   ```json
   "scripts": {
     "test": "jest",
     "test:watch": "jest --watch"
   }
   ```

3. Create test files for components in `src/__tests__/` or alongside component files with `.test.js` extension

### Manual Testing

1. **Authentication Flow**
   - Navigate to `/signup` and create a new account
   - Navigate to `/login` and verify login works
   - Check that JWT tokens are stored in local storage

2. **Notes Management**
   - Create a new note on `/notes` page
   - Edit and update existing notes
   - Delete notes and verify they're removed
   - Search notes by title or tags

3. **Dashboard**
   - Verify statistics display correctly
   - Check activity feed shows recent actions

4. **AI Features**
   - Test AI generation features for note suggestions
   - Verify AI summarization works correctly

5. **Note Sharing**
   - Generate shared links for notes
   - Access notes via shared links in `/shared/[sharedId]` routes

## Project Structure

### Backend (`/backend`)
```
backend/
├── config/           # Database and configuration files
├── controllers/      # Request handlers for routes
├── middleware/       # Express middleware (auth, error handling)
├── models/           # MongoDB models (User, Note)
├── routes/           # API route definitions
├── services/         # Business logic layer
├── uploads/          # User-uploaded files
├── utils/            # Utility functions
├── server.js         # Main server file
└── package.json      # Backend dependencies
```

### Frontend (`/frontend`)
See [frontend/README.md](frontend/README.md) for detailed frontend structure.

## Key Technologies

### Backend
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **bcryptjs** - Password hashing
- **jsonwebtoken** - JWT authentication
- **@google/generative-ai** - AI features
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management
- **Nodemon** - Development auto-reload

### Frontend
- **Next.js** - React framework
- **React** - UI library
- **Tailwind CSS** - Styling
- **Axios** - HTTP client
- **React Hot Toast** - Notifications
- **React Icons** - Icon library
- **React Context** - State management

## Troubleshooting

### Backend Connection Issues

**MongoDB Connection Failed**
- Verify MongoDB is running: `mongod` (for local MongoDB)
- Check MONGO_URI is correct in `.env`
- For MongoDB Atlas, ensure IP whitelist includes your current IP

**Port Already in Use**
```bash
# Change PORT in .env to an available port
# Or kill the process using the port:
# On Windows: netstat -ano | findstr :5000
# On macOS/Linux: lsof -i :5000
```

### Frontend Build Issues

**Module Not Found**
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
```

**NEXT_PUBLIC Variables Not Loading**
- Ensure `.env.local` file exists in frontend directory
- Restart the dev server after adding environment variables
- Only variables prefixed with `NEXT_PUBLIC_` are accessible in browser

### CORS Issues

If frontend can't reach backend:
- Verify backend is running on the correct port
- Check `NEXT_PUBLIC_API_URL` in frontend `.env.local`
- Ensure CORS is enabled in backend (check `server.js`)

## Contributing

1. Create a feature branch: `git checkout -b feature/your-feature`
2. Commit changes: `git commit -m 'Add new feature'`
3. Push to branch: `git push origin feature/your-feature`
4. Open a pull request

## License

ISC

## Support

For issues or questions:
1. Check the [Frontend README](frontend/README.md) for frontend-specific documentation
2. Check the [Backend README](backend/README.md) for backend-specific documentation
3. Review environment variable configuration
4. Check terminal logs for error messages
