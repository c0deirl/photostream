# Photo Stream Application

A full-stack web application for uploading, viewing, and sharing photos and videos.

## Features

- User authentication (register, login, logout)
- Photo and video upload with captions
- Photo stream display with grid layout
- View photos/videos in full-screen modal
- Download photos and videos
- Delete your own uploads
- Responsive design for mobile and desktop
- Docker deployment ready

## Tech Stack

- **Backend**: Node.js, Express, MongoDB, Mongoose
- **Frontend**: React, Context API
- **Authentication**: JWT (JSON Web Tokens)
- **File Storage**: Local file system (uploads directory)
- **Deployment**: Docker, Docker Compose

## Getting Started

### Prerequisites

- Node.js (v14+)
- MongoDB (local or Atlas)
- Docker and Docker Compose (for containerized deployment)

### Local Development Setup

1. **Clone the repository**

2. **Install backend dependencies**
   ```
   npm install
   ```

3. **Install frontend dependencies**
   ```
   cd client
   npm install
   ```

4. **Configure environment variables**
   
   Create a `config/default.json` file with the following content:
   ```json
   {
     "mongoURI": "mongodb://localhost:27017/photostream",
     "jwtSecret": "your_jwt_secret_key"
   }
   ```

5. **Run the application in development mode**
   ```
   # From the root directory
   npm run dev
   ```
   This will start both the backend server and the React frontend concurrently.

### Docker Deployment

1. **Build and start the containers**
   ```
   docker-compose up -d
   ```

2. **Access the application**
   - Frontend: http://localhost
   - Backend API: http://localhost:5000

3. **Stop the containers**
   ```
   docker-compose down
   ```

## API Endpoints

### Authentication

- `POST /api/users` - Register a new user
- `POST /api/auth` - Authenticate user & get token
- `GET /api/auth` - Get authenticated user

### Photos

- `POST /api/photos` - Upload a new photo/video
- `GET /api/photos` - Get all photos/videos
- `GET /api/photos/:id` - Get a specific photo/video
- `DELETE /api/photos/:id` - Delete a photo/video

## Project Structure

```
photo-stream-app/
├── client/                 # React frontend
│   ├── public/             # Static files
│   ├── src/                # React source code
│   │   ├── components/     # React components
│   │   ├── context/        # Context API state management
│   │   ├── utils/          # Utility functions
│   │   ├── App.js          # Main App component
│   │   └── index.js        # Entry point
│   ├── Dockerfile          # Frontend Docker configuration
│   └── nginx.conf          # Nginx configuration for production
├── config/                 # Backend configuration
├── middleware/             # Express middleware
├── models/                 # Mongoose models
├── routes/                 # API routes
├── uploads/                # Uploaded files storage
├── server.js               # Express server entry point
├── Dockerfile              # Backend Docker configuration
└── docker-compose.yml      # Docker Compose configuration
```

## Security Considerations

- JWT authentication for protected routes
- Password hashing with bcrypt
- File type validation for uploads
- File size limits
- User-specific permissions for deletion

## Future Enhancements

- User profiles with avatars
- Social features (likes, comments)
- Sharing options
- Tags and categories
- Search functionality
- Cloud storage integration