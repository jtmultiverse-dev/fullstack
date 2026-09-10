<div align="center">

# 🌐 Social Platform

### Full-Stack Social Networking Application

A modern full-stack social networking platform inspired by applications such as **Threads** and **X**.

Built with **React, TypeScript, Redux Toolkit, Express, Prisma, MongoDB, JWT, Tailwind CSS, and HeroUI**.

<br />

![Status](https://img.shields.io/badge/Status-Development-0A66C2?style=for-the-badge)

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)

![TypeScript](https://img.shields.io/badge/TypeScript-Frontend-3178C6?style=for-the-badge&logo=typescript&logoColor=white)

![Express](https://img.shields.io/badge/Express-API-111111?style=for-the-badge&logo=express)

![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?style=for-the-badge&logo=mongodb&logoColor=white)

![Prisma](https://img.shields.io/badge/Prisma-ORM-2D3748?style=for-the-badge&logo=prisma)

![Redux](https://img.shields.io/badge/Redux-Toolkit-764ABC?style=for-the-badge&logo=redux)

</div>

---

## 📌 Overview

**Social Platform** is a full-stack social networking application inspired by modern microblogging platforms such as Threads and X.

The project demonstrates the implementation of core social-network functionality including authentication, user profiles, posts, comments, likes, and follower relationships.

The application is divided into a React/TypeScript frontend and an Express-based REST API connected to MongoDB through Prisma ORM.

---

## ✨ Core Features

### 👤 User Accounts

- User registration
- User login
- Password hashing with bcrypt
- JWT-based authentication
- Authenticated current-user endpoint
- User profile retrieval
- User profile updates
- User avatars
- User bio
- Location information
- Date of birth support

### 📝 Posts

- Create posts
- Retrieve all posts
- Retrieve individual posts
- Delete posts
- Associate posts with authenticated users

### ❤️ Likes

- Like posts
- Remove likes
- User-to-post like relationships

### 💬 Comments

- Create comments
- Delete comments
- Associate comments with users
- Associate comments with posts

### 👥 Social Relationships

- Follow users
- Unfollow users
- Followers
- Following relationships

### 🔐 Security

- JWT authentication
- Protected API endpoints
- Password hashing using bcrypt
- Authentication middleware
- Environment-based configuration

---

## 🧰 Tech Stack

<table>
<tr>
<td valign="top" width="50%">

### Frontend

- React 19
- TypeScript
- Vite
- Redux Toolkit
- React Redux
- HeroUI
- Tailwind CSS
- Framer Motion
- HTML5
- CSS3

</td>

<td valign="top" width="50%">

### Backend

- Node.js
- Express.js
- Prisma ORM
- MongoDB
- JSON Web Tokens
- bcrypt
- Multer
- REST API
- Docker

</td>
</tr>
</table>

---

## 🏗️ Application Architecture

```text
React + TypeScript
        │
        ▼
Redux Toolkit
        │
        ▼
REST API
        │
        ▼
Express Router
        │
        ▼
Authentication Middleware
        │
        ▼
Controllers
        │
        ▼
Prisma ORM
        │
        ▼
MongoDB
````

The project separates frontend state management, API communication, authentication logic, application controllers, and database access.

---

## 🗃️ Database Architecture

The application uses MongoDB with Prisma ORM.

### User

```text
User
├── id
├── email
├── password
├── name
├── avatarUrl
├── dateOfBirth
├── bio
├── location
├── posts
├── likes
├── comments
├── followers
├── following
├── createdAt
└── updatedAt
```

### Post

```text
Post
├── id
├── content
├── author
├── authorId
├── likes
├── comments
└── createdAt
```

### Comment

```text
Comment
├── id
├── content
├── user
├── userId
├── post
└── postId
```

### Like

```text
Like
├── id
├── user
├── userId
├── post
└── postId
```

### Follow

```text
Follow
├── id
├── follower
├── followerId
├── following
└── followingId
```

---

## 🔗 API Endpoints

### Authentication

| Method | Endpoint    | Description                 |
| ------ | ----------- | --------------------------- |
| `POST` | `/register` | Register a new user         |
| `POST` | `/login`    | Authenticate user           |
| `GET`  | `/current`  | Retrieve authenticated user |

### Users

| Method | Endpoint     | Description           |
| ------ | ------------ | --------------------- |
| `GET`  | `/users/:id` | Retrieve user profile |
| `PUT`  | `/users/:id` | Update user profile   |

### Posts

| Method   | Endpoint     | Description              |
| -------- | ------------ | ------------------------ |
| `POST`   | `/posts`     | Create post              |
| `GET`    | `/posts`     | Retrieve posts           |
| `GET`    | `/posts/:id` | Retrieve individual post |
| `DELETE` | `/posts/:id` | Delete post              |

### Comments

| Method   | Endpoint        | Description    |
| -------- | --------------- | -------------- |
| `POST`   | `/comments`     | Create comment |
| `DELETE` | `/comments/:id` | Delete comment |

### Likes

| Method   | Endpoint     | Description |
| -------- | ------------ | ----------- |
| `POST`   | `/likes`     | Like post   |
| `DELETE` | `/likes/:id` | Remove like |

### Following

| Method   | Endpoint        | Description   |
| -------- | --------------- | ------------- |
| `POST`   | `/follow`       | Follow user   |
| `DELETE` | `/unfollow/:id` | Unfollow user |

Protected endpoints require authentication through JWT middleware.

---

## 🔐 Authentication Flow

```text
User Login
    │
    ▼
Credentials
    │
    ▼
Express API
    │
    ▼
Password Verification
    │
    ▼
JWT Generation
    │
    ▼
Authenticated Client
    │
    ▼
Protected API Routes
```

Passwords are hashed using **bcrypt**, while authenticated requests are protected using **JSON Web Tokens**.

---

## 🎨 Frontend

The frontend is built with React and TypeScript.

Main frontend technologies include:

```text
React 19
TypeScript
Redux Toolkit
HeroUI
Tailwind CSS
Framer Motion
Vite
```

Redux Toolkit is used for centralized application state and API-related frontend logic.

HeroUI and Tailwind CSS provide the foundation for the user interface, while Framer Motion enables animated UI interactions.

---

## 🧪 Development Tooling

The frontend development environment includes:

* ESLint
* Prettier
* TypeScript type checking
* Vitest
* Testing Library
* Vite

Available development scripts include:

```bash
npm run dev
npm run build
npm run lint
npm run format
npm run type-check
npm run test
```

---

## 📁 Project Structure

```text
fullstack/
│
├── express-api/
│   ├── bin/
│   ├── controllers/
│   ├── middleware/
│   ├── prisma/
│   ├── routes/
│   ├── app.js
│   ├── Dockerfile
│   ├── docker-compose.yml
│   ├── package.json
│   └── prisma.config.ts
│
├── react-client/
│   ├── src/
│   │   ├── app/
│   │   │   ├── services/
│   │   │   ├── hooks.ts
│   │   │   ├── store.ts
│   │   │   └── type.ts
│   │   │
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── utils/
│   │
│   ├── package.json
│   ├── tailwind.config.js
│   ├── vite.config.ts
│   └── tsconfig.json
│
├── .gitignore
└── README.md
```

---

## 🚀 Getting Started

### Clone Repository

```bash
git clone https://github.com/jtmultiverse-dev/fullstack.git
cd fullstack
```

---

## ⚙️ Backend Setup

```bash
cd express-api
npm install
```

Create your environment configuration:

```env
DATABASE_URL="YOUR_MONGODB_CONNECTION_STRING"
JWT_SECRET="YOUR_SECRET_KEY"
```

Generate Prisma Client:

```bash
npx prisma generate
```

Start backend development server:

```bash
npm run dev
```

---

## 💻 Frontend Setup

Open another terminal:

```bash
cd react-client
npm install
npm run dev
```

Vite will provide the local development URL.

---

## 🐳 Docker

The backend contains Docker configuration files:

```text
Dockerfile
docker-compose.yml
```

These can be used to containerize the backend environment.

---

## 🖼️ Screenshots

Project screenshots will be added here.

| Feed        | Profile     |
| ----------- | ----------- |
| Coming soon | Coming soon |

| Post        | Authentication |
| ----------- | -------------- |
| Coming soon | Coming soon    |

---

## 🗺️ Project Roadmap

### Social Features

* [x] User registration
* [x] User authentication
* [x] JWT protected routes
* [x] User profiles
* [x] Profile updates
* [x] Posts
* [x] Comments
* [x] Likes
* [x] Follow users
* [x] Unfollow users
* [ ] Notifications
* [ ] Reposts
* [ ] Bookmarks
* [ ] Direct messages

### Frontend

* [x] React
* [x] TypeScript
* [x] Redux Toolkit
* [x] Tailwind CSS
* [x] HeroUI
* [x] Framer Motion
* [ ] Responsive UI improvements
* [ ] Advanced loading states
* [ ] Infinite scrolling
* [ ] Search experience

### Backend / Infrastructure

* [x] Express REST API
* [x] MongoDB
* [x] Prisma ORM
* [x] JWT authentication
* [x] bcrypt password hashing
* [x] Docker configuration
* [ ] Production deployment
* [ ] Rate limiting
* [ ] Production logging
* [ ] CI/CD

---

## 🎯 Project Purpose

This project was created to practice and demonstrate:

* Full-stack web development
* TypeScript-based frontend development
* REST API design
* Authentication
* Authorization concepts
* NoSQL database modeling
* Social relationship modeling
* State management
* Modern React development
* Docker-based backend configuration

---

## 👨‍💻 Author

### Jaba Tavdgiridze

**Front-End / Full-Stack Web Developer**

GitHub
[jtmultiverse-dev](https://github.com/jtmultiverse-dev)

---

<div align="center">

### 🚧 Project Status

**Development / Portfolio Project**

A full-stack social networking application inspired by modern microblogging platforms.

<br />

⭐ Explore the repository to see the implementation.

</div>
