# Photo Stream App

A full-stack photo and video stream application built with modern web technologies. I needed a program to be able to share photos and videos of my kids soccer team, but without posting them on facebook or other social media. I wanted privacy, and to know where my data and pictures of my kids are. This application allows the parents to post pictures and videos (without reduced quality) and maintain some peace of mind on where the pictures are. 

## Features
- [x] Media upload with drag & drop support
- [x] Responsive media grid layout
- [x] Video preview streaming
- [x] Dark/light mode toggle

## Tech Stack
- **Frontend**: React + Vite, Tailwind CSS
- **Backend**: Node.js, Express, Mongoose
- **Infrastructure**: Docker Compose, MongoDB

## Quick Start
1. Clone the repository
```bash
git clone https://github.com/c0deirl/photostream.git
cd photo-stream-app
```

2. Start with Docker
```bash
docker-compose up --build
```

## Usage
Visit http://localhost/ to access the app after starting services. Upload media files using the interface - formats supported include:
- 🖼️ JPEG/PNG/WEBP images
- ▶️ MP4/WebM videos

## Screenshots
<img width="1352" height="728" alt="Screenshot 2025-10-09 072806" src="https://github.com/user-attachments/assets/936ac585-14d0-4853-9289-fbdc09109f8a" />


## Contributing
PRs and issues are welcome! Follow these steps:
1. Fork the repo
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open pull request

## License
Distributed under the MIT License. See `LICENSE` for more details.

## Authors
- c0deirl for initial work and development

## Acknowledgements
- [MUI](https://mui.com)
- [Docker Documentation](https://docs.docker.com)
- [MongoDB](https://www.mongodb.com/)

MIT License | 2021-2025 | c0deirl
