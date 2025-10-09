# Photo Stream App

A full-stack photo and video stream application built with modern web technologies.  
I needed a program to be able to share photos and videos of my kids soccer team, but without posting them on facebook or other social media. I wanted privacy, and to know where my data and pictures of my kids are.  
This application allows the parents to post pictures and videos (without reduced quality) and maintain some peace of mind on where the pictures are. 

## Features

- Customizable Logo and Application Title
- Photo stream display with grid layout
- View photos/videos in full-screen modal
- Download photos and videos
- Delete your own uploads
- Responsive design for mobile and desktop
- Docker deployment ready
- Video preview streaming
- Dark/light mode toggle
- User authentication (register, login, logout)
- Photo and video upload with captions

## Tech Stack
- **Backend**: Node.js, Express, MongoDB, Mongoose
- **Frontend**: React, Context API
- **Authentication**: JWT (JSON Web Tokens)
- **File Storage**: Local file system (uploads directory)
- **Deployment**: Docker, Docker Compose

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

## Usage
Visit http://localhost/ to access the app after starting services. Upload media files using the interface - formats supported include:
- 🖼️ JPEG/PNG/WEBP images
- ▶️ MP4/WebM videos

## Screenshots
<img width="1352" height="728" alt="Screenshot 2025-10-09 072806" src="https://github.com/user-attachments/assets/936ac585-14d0-4853-9289-fbdc09109f8a" />
<img width="1334" height="892" alt="Screenshot 2025-10-09 075342" src="https://github.com/user-attachments/assets/6433365e-35c6-4a8b-bc68-885669c3aeb7" />
<img width="1319" height="878" alt="Screenshot 2025-10-09 075555" src="https://github.com/user-attachments/assets/863a6f25-05ac-451b-81ef-09c232241281" />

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

## Contributing
PRs and issues are welcome! Follow these steps:
1. Fork the repo
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open pull request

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

## License
Distributed under the MIT License. See `LICENSE` for more details.  

MIT License | 2021-2025 | c0deirl
