
# Jotish Assessment – ReactJS Application

## 📌 Project Overview
This is a **ReactJS application** built as part of the **Jotish Assessment**.  
The app contains 4 main screens and demonstrates authentication, API integration, data visualization, camera usage, and responsive UI using **Tailwind CSS**.

---

## 🚀 Features

### 🔐 Login Page
- Username and Password input
- Hardcoded validation:
  - **Username:** testuser  
  - **Password:** Test123
- On successful login → Redirects to **List Page**
- Error handling for incorrect credentials

### 📋 List Page
- Fetches and displays data from the REST API
- API Endpoint:
  ```
  https://backend.jotish.in/backend_dev/gettabledata.php
  ```
- POST Body:
  ```json
  {
    "username": "test",
    "password": "123456"
  }
  ```
- Displays employee data in a list/table
- Click on any row → Navigates to **Details Page**
- Button to view **Bar Graph** (first 10 employee salaries)

### 📄 Details Page
- Shows complete details of the selected item
- **Capture Photo** button using device camera
- Uses browser media devices API

### 📸 Photo Result Page
- Displays the captured image preview
- Clean UI for viewing the photo

### 📊 Data Visualization
- **Bar Graph** for first 10 employee salaries
- Creative UI using Tailwind CSS
- (Optional) Map integration for cities representation

---

## 🛠️ Tech Stack
- **Frontend:** ReactJS (Vite)
- **Styling:** Tailwind CSS
- **Routing:** React Router
- **Charts:** Chart.js / Recharts (if used)
- **Camera:** MediaDevices API
- **API Handling:** Fetch / Axios

---

## 📂 Folder Structure
```
src/
│── components/
│   ├── BarChart.jsx
│   ├── Card.jsx
│   ├── EmployeeMap.jsx
│
│──context/
│  │──employeeContext.jsx
│
│── pages/
│   ├── Login.jsx
│   ├── List.jsx
│   ├── Details.jsx
│   ├── visuals.jsx
│
│── App.jsx
│── main.jsx
```

---

## ⚙️ Environment Variables
Create a `.env` file in the root:

```
VITE_API_URL=https://backend.jotish.in/backend_dev/gettabledata.php
```

Usage in React:
```js
const API_URL = import.meta.env.VITE_API_URL;
```

---

## ▶️ How to Run Locally

### 1️⃣ Clone the repository
```
git clone https://github.com/arshadjamil13/Jotish_assessment.git
cd Frontend
```

### 2️⃣ Install dependencies
```
npm install
```

### 3️⃣ Run the development server
```
npm run dev
```

App will run on:
```
http://localhost:5173
```

---

## 🔑 Test Credentials
```
Username: testuser
Password: Test123
```

---

## 🎨 UI Highlights
- Fully responsive design
- Clean Tailwind components
- Error handling and loading states
- Navigation between pages
- Camera integration for real-time photo capture

---

## 📈 Bonus Implementations
- Bar chart visualization for salaries
- Creative layout and user experience
- Reusable components

---

## 👨‍💻 Author
**Arshad Jamil**  
Frontend / MERN Developer  

---

## 📌 Notes
- Make sure camera permissions are allowed in the browser
- API requires POST request with given JSON body
- Works best in modern browsers (Chrome, Edge)

---
