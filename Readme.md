# 🎥 Video Player/Streaming Backend API

<div align="center">

<img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white"/>
<img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white"/>
<img src="https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white"/>
<img src="https://img.shields.io/badge/Mongoose-880000?style=for-the-badge"/>
<img src="https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens"/>
<img src="https://img.shields.io/badge/Cloudinary-3448C5?style=for-the-badge&logo=cloudinary"/>
<img src="https://img.shields.io/badge/Postman-FF6C37?style=for-the-badge&logo=postman"/>

### 🚀 A scalable YouTube-inspired Backend built using Express.js, MongoDB Atlas & Mongoose.

</div>

---

# 📖 Overview

This project is a complete backend for a **Video Streaming Platform** inspired by **YouTube**.

It provides REST APIs for user authentication, video uploading, playlist management, subscriptions, tweets/community posts, likes, comments, watch history, and many other core functionalities required in a modern video platform.

The project focuses on writing clean, modular and scalable backend architecture following industry practices.

---

# ✨ Features

## 👤 Authentication

- User Registration
- Login
- Logout
- JWT Authentication
- Refresh Token
- Secure Password Hashing
- Protected Routes

---

## 🎥 Video Management

- Upload Video
- Upload Thumbnail
- Update Video
- Delete Video
- Publish / Unpublish Video
- Get Single Video
- Get All Videos

---

## ❤️ Like System

- Like Videos
- Like Comments
- Remove Like
- Get Likes

---

## 💬 Comments

- Add Comment
- Update Comment
- Delete Comment
- Fetch Video Comments

---

## 📺 Playlist

- Create Playlist
- Update Playlist
- Delete Playlist
- Add Video
- Remove Video
- Get User Playlists

---

## 🔔 Subscription

- Subscribe Channel
- Unsubscribe Channel
- Get Subscribers
- Get Subscribed Channels

---

## 📝 Tweets (Community Posts)

- Create Tweet
- Update Tweet
- Delete Tweet
- Fetch Tweets

---

## 👤 User

- Update Profile
- Update Avatar
- Update Cover Image
- Change Password
- Watch History
- Channel Profile

---

# 🛠 Tech Stack

| Technology           | Purpose                                     |
| -------------------- | ------------------------------------------- |
| Node.js              | JavaScript Runtime Environment              |
| Express.js           | Backend Framework                           |
| MongoDB Atlas        | Cloud Database                              |
| Mongoose             | MongoDB ODM                                 |
| JWT (JSON Web Token) | Authentication & Authorization              |
| Bcrypt               | Password Hashing                            |
| Multer               | File Upload Handling                        |
| Cloudinary           | Cloud Media Storage                         |
| Cookie Parser        | Cookie Management                           |
| dotenv               | Environment Variable Management             |
| Nodemon              | Automatic Server Restart During Development |
| Postman              | API Testing                                 |

---

# 📂 Project Structure

```
Video-Player/
│
├── public/
│
├── src/
│   ├── controllers/
│   ├── db/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── app.js
│   ├── constants.js
│   └── index.js
│
├── .env
├── .gitignore
├── package.json
└── package-lock.json
```

---

# ⚙️ Installation

Clone the repository

```bash
git clone https://github.com/yourusername/video-player-backend.git
```

Move into the project

```bash
cd video-player-backend
```

Install dependencies

```bash
npm install
```

Create a `.env` file

```env
PORT=8000

MONGODB_URI=your_mongodb_atlas_connection

ACCESS_TOKEN_SECRET=your_access_secret
ACCESS_TOKEN_EXPIRY=1d

REFRESH_TOKEN_SECRET=your_refresh_secret
REFRESH_TOKEN_EXPIRY=10d

CLOUDINARY_CLOUD_NAME=

CLOUDINARY_API_KEY=

CLOUDINARY_API_SECRET=
```

Run the project

```bash
npm run dev
```

---

# 🚀 API Modules

```
Authentication

Users

Videos

Comments

Likes

Tweets

Subscriptions

Playlists

Dashboard

Health Check
```

---

# 🔐 Authentication

The project uses

- JWT Access Token
- Refresh Token
- HTTP Only Cookies
- Protected Routes
- Middleware-based Authorization

---

# ☁️ Database

MongoDB Atlas is used as the primary database.

Collections include:

- Users
- Videos
- Comments
- Likes
- Playlists
- Tweets
- Subscriptions

---

# 📤 File Uploads

Media uploads are handled using:

- Multer
- Cloudinary

Supported uploads:

- Avatar
- Cover Image
- Video File
- Thumbnail

---

# 📌 Design Principles

✔ MVC Architecture

✔ Modular Routing

✔ Reusable Middleware

✔ Error Handling

✔ Async Wrapper

✔ Custom API Response

✔ Clean Folder Structure

✔ Scalable Codebase

---

# 📈 Future Improvements

- Video Streaming
- Search API
- Recommendation System
- Notifications
- Live Streaming
- Video Analytics
- Admin Dashboard
- Email Verification
- Forgot Password OTP
- Video Transcoding
- Redis Caching

---

# 🧪 API Testing

The APIs were tested using:

- Postman

---

# 💡 Learning Outcomes

During this project I learned:

- Express.js Architecture
- MongoDB Data Modeling
- JWT Authentication
- File Upload using Multer
- Cloudinary Integration
- REST API Design
- Authentication & Authorization
- Middleware Design
- MVC Pattern
- Error Handling
- Production Ready Backend Structure

---

# 🤝 Contributing

Contributions are always welcome.

1. Fork the repository
2. Create your feature branch

```bash
git checkout -b feature/NewFeature
```

3. Commit your changes

```bash
git commit -m "Added New Feature"
```

4. Push

```bash
git push origin feature/NewFeature
```

5. Open a Pull Request

---

# ⭐ Show your support

If you found this project helpful,

⭐ Star this repository

🍴 Fork it

📢 Share it with others

---

# 👨‍💻 Author

**Asmit Yadav**

MERN | Full Stack Developer

Built with ❤️ using Node.js, Express.js & MongoDB Atlas.
