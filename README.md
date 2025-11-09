# 🖋️ DigitalDraw — Digital Signature Web App

## ✨ Overview

**DigitalDraw** is a modern, browser-based **digital signature application** that allows users to **draw, edit, and save their signatures** digitally in multiple formats (PNG, JPG, PDF).  
It offers a smooth, responsive, and intuitive experience using **React**, **Canvas API**, and **Tailwind CSS** on the frontend, with a simple **Node.js + Express** backend to handle saving of signatures.

---

## 🚀 Features

- 🖊️ **Smooth Drawing Canvas** — Real-time drawing using HTML5 Canvas  
- 🎨 **Customizable Pen** — Adjust pen color and thickness dynamically  
- 🧽 **Eraser Tool** — Switch between pen and eraser easily  
- ↩️ **Undo / Redo** — Step back or forward through strokes  
- 💾 **Download Options** — Export signature as **PNG**, **JPG**, or **PDF**  
- ☁️ **Backend Integration** — Save signatures on the server for later use  
- 📱 **Responsive UI** — Works on desktops, tablets, and touchscreen devices  

---

## 🧩 Architecture Overview

```
+---------------------------------------------------+
|                   Frontend (React)                |
|---------------------------------------------------|
|  - React (Vite) app                               |
|  - Canvas API for drawing                         |
|  - Axios for API communication                    |
|  - Tailwind CSS for modern UI                     |
+---------------------------------------------------+
               │  POST /save-signature
               ▼
+---------------------------------------------------+
|                   Backend (Node.js)               |
|---------------------------------------------------|
|  - Express.js REST API                            |
|  - CORS enabled                                   |
|  - body-parser for JSON handling                  |
|  - File System for saving image/PDF files         |
|  - Converts Base64 image data to files            |
+---------------------------------------------------+
               │
               ▼
+---------------------------------------------------+
|                  Local Storage / Cloud            |
|  - Files saved as PNG / JPG / PDF                 |
+---------------------------------------------------+
```

---

## ⚙️ Tech Stack

| Layer | Technology | Description |
|-------|-------------|-------------|
| **Frontend** | React (Vite) | Fast UI rendering and reactivity |
|  | Tailwind CSS | Utility-first responsive styling |
|  | Axios | HTTP client for sending requests |
| **Backend** | Node.js + Express | RESTful API and file handling |
| **Storage** | File System | Stores images locally |
| **Data Format** | Base64 | Canvas image data encoded as Base64 |
| **Output Formats** | PNG, JPG, PDF | Supported export options |

---

## 📋 Technical Specifications

| Feature | Description |
|----------|-------------|
| **Canvas Resolution** | 600 × 400 px |
| **Drawing Engine** | Native HTML5 Canvas |
| **Supported Formats** | PNG, JPG, PDF |
| **Storage Method** | Base64 → File System |
| **Backend Port** | `4000` |
| **Frontend Port** | `5173` |
| **Node Version** | ≥ 18.x |
| **Package Manager** | npm or yarn |

---

## 💡 Why This App is Useful

- ✅ Eliminates **manual signature scanning and paperwork**  
- ✅ Enables **remote document signing** and **instant digital approval**  
- ✅ Works seamlessly on **desktop and touch devices**  
- ✅ Can be integrated into **document management systems**, **contract portals**, or **e-signature apps**  
- ✅ Promotes **eco-friendly, paperless workflow**

---

## 🧱 Project Structure

```
digitalDraw/
├── backend/
│   ├── server.js
│   ├── package.json
│   └── signatures/
├── frontend/
│   ├── src/
│   │   └── App.jsx
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   └── tailwind.config.js
└── README.md
```

---

## 🖥️ Installation & Setup

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/yourusername/digitalDraw.git
cd digitalDraw
```

---

### 2️⃣ Setup Backend
```bash
cd backend
npm install
node server.js
```
By default, backend runs on:  
📍 [http://localhost:4000](http://localhost:4000)

---

### 3️⃣ Setup Frontend
```bash
cd ../frontend
npm install
npm run dev
```
Frontend will start at:  
🌐 [http://localhost:5173](http://localhost:5173)

---

## 🔗 API Documentation

### **POST /save-signature**

**Description:** Saves a signature image or converts it into a PDF.

**Request Body:**
```json
{
  "image": "data:image/png;base64,...",
  "format": "png"
}
```

**Supported formats:** `png`, `jpg`, `pdf`

**Response Example:**
```json
{
  "success": true,
  "message": "Signature saved successfully!"
}
```

---

## 🧩 User Flow

1. User opens app → Canvas loads  
2. Draw signature using mouse or touch  
3. Adjust color and thickness if needed  
4. Undo / Redo actions as desired  
5. Click **Save** or **Download** → select desired format (PNG, JPG, PDF)  
6. Signature is either downloaded or stored on backend server  

---

## 🧪 How It Works (Technical Explanation)

- The **Canvas API** captures all drawing paths.  
- Each stroke is stored in an array (for undo/redo support).  
- When the user clicks **Save**, the canvas content is converted to a **Base64 image** via:
  ```js
  canvas.toDataURL("image/png");
  ```
- The Base64 data is sent to the backend (`/save-signature` endpoint).  
- The backend decodes it and writes it to a file in the `/signatures` folder.  
- If `format` = `"pdf"`, it uses `pdfkit` or `jspdf` to convert image to a downloadable PDF.

---

## 🧠 Future Enhancements

- 🔒 User authentication & session-based signature saving  
- ☁️ Cloud integration (AWS S3, Firebase, or Google Drive)  
- 📝 Overlay signatures directly on uploaded documents  
- 📱 Convert to PWA for mobile signing  
- 🧾 Multi-page PDF export  
- ✍️ AI-enhanced handwriting smoothing  

---

## 👨‍💻 Author

**Aniruddha Sawant**  
💼 Software Engineer | Passionate about building intuitive web applications  
📧 Contact: [your.email@example.com]  
🌐 GitHub: [https://github.com/yourusername](https://github.com/yourusername)

---

## 🧾 License

This project is licensed under the **MIT License**.  
You are free to use, modify, and distribute it for personal or commercial use.

---

## 🖼️ Screenshots (Optional)

_Add screenshots or demo GIFs here once ready:_
```
/screenshots/
  ├── home.png
  ├── draw.png
  └── save.png
```

---

## 🧭 Summary

DigitalDraw is a **complete digital signature creation tool** — simple, responsive, and extensible.  
Whether you need to sign documents, capture handwritten input, or integrate digital signing into a workflow, this project provides a clean foundation built on modern web technologies.
