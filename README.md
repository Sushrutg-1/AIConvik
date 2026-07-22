# 🤖 AIConvik

AIConvik is a full-stack AI chatbot web application that lets users interact with multiple AI models through a modern chat interface. It features conversation history, thread management, user authentication, and a clean responsive UI.

> **Note**
>
> The project currently uses **Google Gemini 2.5 Flash** because the **OpenAI API quota has been exhausted**. The OpenAI integration is already implemented and can be enabled again by adding a valid API key.

---

## 🌐 Live Demo

**Frontend:** https://aiconvik-frontend.onrender.com/

**Backend API:** https://aiconvik.onrender.com/

---

## 📸 Screenshots

### 🏠 Home Page


![Home Page](./screenshots/home.png)


---

### 💬 Chat Interface


![Chat Page](./screenshots/chat.png)


---

## ✨ Features

- 🤖 AI Chat Interface
- 💬 Conversation History
- 🧵 Thread Management
- 🌙 Clean Modern Interface

---

## 🛠 Tech Stack

### Frontend

- React
- Vite
- Context API
- CSS
- React Router
- Axios

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose

### AI Models

- ChatGPT 4o-mini _(Integrated)_
- Gemini 2.5 Flash _(Currently Active)_

---

## 📂 Project Structure

```
AIConvik
├── Backend
│   ├── controllers
│   ├── db
│   ├── init
│   ├── middlewares
│   ├── models
│   ├── routes
│   ├── services
│   ├── utils
│   ├── app.js
│   └── server.js
│
├── frontend
│   ├── public
│   ├── src
│   │   ├── assets
│   │   ├── components
│   │   ├── context
│   │   ├── pages
│   │   └── styles
│   └── vite.config.js
│
└── README.md
```

---

# 🚀 Getting Started

## Clone Repository

```bash
git clone https://github.com/Sushrutg-1/AIConvik.git

cd AIConvik
```

---

## Backend Setup

```bash
cd Backend

npm install
```

Create a `.env` file inside the Backend folder.

```env
PORT=8080

MONGODB_URI=your_mongodb_connection_string

OPENAI_API_KEY=your_openai_api_key

GEMINI_API_KEY=your_gemini_api_key
```

Start the backend:

```bash
npm start
```

---

## Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

---

## 📦 API Status

| Provider         | Status         |
| ---------------- | -------------- |
| ChatGPT 4o-mini  | ✅ Implemented |
| Gemini 2.5 Flash | ✅ Active      |

> Currently, responses are generated using **Gemini 2.5 Flash** because the OpenAI API quota has been exceeded.

---

## 👨‍💻 Author

Developed by **Sushrut Gondane**

---

⭐ If you found this project helpful, consider giving it a star.
