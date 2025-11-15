# Upjaoo Smart Farm Chatbot

🌾 **Overview**
Upjaoo Smart Farm Chatbot is an AI-powered multilingual assistant (**Marathi, Hindi, English**) designed to help farmers access agriculture-related information easily. It provides:

* Weather forecasts
* Soil testing guidance
* Upjaoo product support
* Farm equipment help
* General agricultural assistance

This project includes a **React + Vite frontend** and a **Python FastAPI backend**.

---

## 📁 Project Structure

```
UpjaooChatbot/
│── README.md
│── Screenshot/
│   ├── Homepage1.PNG
│   ├── EnglishChatPage1.PNG
│   ├── HindiChatPage1.PNG
│   ├── MarathiChatPage1.PNG
│   ├── MarathiChatPage2.PNG
│── assets/
│── backend/
│   └── main.py
│── frontend/
    │── chat.css
    │── chat.js
    │── index.html
    │── upjaoo-frontend/
        │── public/
        │   ├── UPJAOO_Eng_logo-1-186x186.webp
        │   ├── upjaoo_logo.png
        │── src/
            ├── App.jsx
            ├── App.css
            ├── index.css
            ├── main.jsx
            ├── index.tsx
            ├── chatbotLogic.js
            └── components/
                ├── Chatbot.jsx
                └── Chatbot.css
```

---

## ⚙️ Technologies Used

### **Frontend**

* React (Vite)
* Tailwind CSS
* Custom CSS for chatbot UI

### **Backend**

* Python FastAPI
* Uvicorn

---

## 🚀 Features

* 🌐 Multilingual Support (English, Marathi, Hindi)
* 💬 Slide-out AI Chat Interface
* 🧪 Soil Testing Information
* 🧴 Upjaoo Product Information
* 🚜 Farm Equipment Guidance
* ☀️ Accurate 10-day Weather Forecast
* 📞 General Help & Support
* ↩️ Dynamic Go Back Navigation

---

## 🛠️ Backend Setup (FastAPI)

### 1. Navigate to backend folder

```bash
cd backend
```

### 2. Install dependencies

```bash
pip install fastapi uvicorn
```

### 3. Run the backend server

```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

Backend will run at:

```
http://localhost:8000
```

---

## 🎨 Frontend Setup (React + Vite)

### 1. Go to frontend folder

```bash
cd frontend/upjaoo-frontend
```

### 2. Install all node modules

```bash
npm install
```

### 3. Run the frontend server

```bash
npm run dev
```

Frontend will run at:

```
http://localhost:5173
```

---

## 🔗 API Communication

Frontend sends data via:

```
POST /chat
```

**Backend returns:**

* AI-generated response text
* Recommended options (if available)

---

## 🖼️ Screenshots

Below are the actual UI screenshots displayed directly in the README.

### **Homepage**

![Homepage Screenshot](./Screenshot/Homepage1.PNG)

### **English Chat Page**

![English Chat](./Screenshot/EnglishChatPage1.PNG)

### **Hindi Chat Page**

![Hindi Chat](./Screenshot/HindiChatPage1.PNG)

### **Marathi Chat Page (1)**

![Marathi Chat 1](./Screenshot/MarathiChatPage1.PNG)

### **Marathi Chat Page (2)**

![Marathi Chat 2](./Screenshot/MarathiChatPage2.PNG)

These images help developers quickly understand the UI and chat workflow.

---

## 📌 How to Run the Complete Project

### 1. Start Backend

```bash
cd backend
uvicorn main:app --reload
```

### 2. Start Frontend

```bash
cd frontend/upjaoo-frontend
npm run dev
```

### 3. Open Browser

```
http://localhost:5173
```

Chatbot will load with homepage & slide-out chat icon.

---

## ✔️ Deployment (Future)

### Frontend

* Vercel
* Netlify

### Backend

* AWS EC2
* Render
* Railway

Add **CORS support** in FastAPI when deploying.

---

## 📌 Future Enhancements

* Voice input/output
* Auto weather location detection
* Upjaoo product database integration
* WhatsApp bot integration

---
