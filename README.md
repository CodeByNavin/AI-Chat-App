# 🚀 Project Setup Guide

This repository contains the full-stack application integrated with **Ollama** and the **neural-chat:7b** model. Follow the steps below to get your local environment up and running.

---

## 📋 Prerequisites

Ensure you have the following installed on your system:

* **Python:** 3.9+
* **Node.js:** v18+
* **Package Manager:** `npm` or `bun`
* **Ollama:** [Download here](https://ollama.com/download)

---

## 🛠️ Installation Steps

### 1. Install Ollama & Model
First, ensure Ollama is installed and the specific model is available locally.

```bash
# Verify Ollama installation
ollama --version

# Pull the neural-chat model
ollama pull neural-chat:7b

# Verify the model is ready
ollama list
```

### 2. Backend Setup
Navigate to the backend directory and configure your Python environment.

```bash
cd backend

# Install dependencies
pip install -r requirements.txt

# Start the backend server
python main.py
```

### 3. Frontend Setup
Open a new terminal window and initialize the frontend application.

```bash
cd frontend

# Install dependencies
npm install 
# OR if using bun: bun install

# Start the development server
npm run dev
# OR if using bun: bun run dev
```

Once everything is running, open your browser to:
👉 http://localhost:5173 (or the URL provided in your terminal).