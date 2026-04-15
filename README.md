# Password Strength Analyzer

Welcome to the **Password Strength Analyzer**, a full-stack security application designed to analyze, score, and provide actionable feedback on password security. 

This project goes beyond simple regex checks by providing entropy calculations mathematically, dictionary-based vulnerability detections, and progressive scoring.

---

## 🏗️ Project Architecture

This application follows a decoupled client-server architecture:

### 1. `frontend/` (Next.js Application)
A dynamic, responsive, and visually stunning user interface built with Next.js and TailwindCSS.
- **Tech Stack:** React, Next.js, TailwindCSS, Lucide Icons.
- **Design Elements:** Glassmorphism, dark mode default, dynamic CSS animations.
- **Role:** Handles user inputs, visualizes entropy data, and presents score and suggestions through an immersive dashboard.

### 2. `backend/` (Node.js & Express API)
A high-performance standalone REST API handling the computationally heavy lifting and intelligence.
- **Tech Stack:** Node.js, Express, CORS.
- **Role:** Processes the password string against mathematical models and known dictionaries.
- **Key Modules:** 
  - `analyzer.js`: Core strength calculation. Evaluates dictionary hashes, sequence patterns strings (`qwerty`, `1234`), length, and diversity bounds. 
  - `dictionary.js`: Constant-time lookup checks against a local list of highly exposed common passwords.

---

## ✨ Features

- **Real-Time Analysis**: Debounced API feedback for instantly analyzing passwords as they are typed.
- **Entropy Calculation**: Cryptographically accurate evaluations utilizing the formula `Log₂(Charset) × Length`.
- **Intelligent Scoring**: A comprehensive 0-100 score that combines base composition points with dynamic penalty/bonus algorithms.
- **Vulnerability Breakdown**: Tells you exactly *why* a password may be weak (e.g., "Contains sequential numbers", "Found in common password dictionary").
- **Actionable Suggestions**: Positive reinforcement and clear steps on how to improve the provided string.

---

## 🚀 Getting Started Locally

To run the full stack on your local machine, you will need two separate terminal windows.

### Step 1: Start the Backend Server

1. Open a terminal and navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Express server:
   ```bash
   npm start
   ```
   *The backend will now listen for API requests on `http://localhost:3001`.*

### Step 2: Start the Frontend Application

1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   *The application will boot up at `http://localhost:3000`.*

---

## 💡 Future Improvements
- Expand the local `dictionary.js` or integrate with the `pwnedpasswords` API to detect data breaches.
- Introduce advanced zxcvbn integration.
- Implement user authentication to save test histories.

---
*Created as part of a secure codebase application.*
