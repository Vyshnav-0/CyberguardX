# CyberGuardX - Advanced Threat Detection Platform 🛡️

CyberGuardX is a state-of-the-art cybersecurity platform designed to detect and analyze digital threats in real-time. It leverages a hybrid engine combining traditional **Heuristic Analysis**, **Signature Matching**, and **Generative AI** (via Large Language Models) to identify sophisticated phishing attacks, malicious URLs, and compromised files.

![CyberGuardX Banner](https://via.placeholder.com/1200x600.png?text=CyberGuardX+Platform)

## 🚀 Key Features

### 🔍 1. Neural URL Scanner
- **AI-Powered Analysis**: Uses models like **Gemini 2.0 Flash** and **Llama 3** to analyze URL structure, keywords, and obfuscation techniques.
- **Deep Forensics**: Detects IP-based URLs, suspicious TLDs, and social engineering patterns.
- **Explainable AI (XAI)**: Provides human-readable reasoning for every verdict (e.g., *"Suspicious TLD .xyz used with login keywords"*).

### 📂 2. DeepGuard File Scanner
- **Multi-Engine Simulation**: Simulates detection results from 10+ major antivirus vendors (Kaspersky, BitDefender, etc.).
- **Entropy Analysis**: Calculates Shannon Entropy to detect packed or encrypted malware executables.
- **Signature Matching**: Includes native support for **EICAR** test file detection with 100% confidence override.
- **AI Fallback System**: Robust architecture that seamlessly switches between multiple free LLM providers (Google, Meta, Mistral) to ensure high availability.

### 🎨 3. Cyberpunk UI/UX
- **Glassmorphism Design**: Modern, translucent UI components built with **Tailwind CSS v4**.
- **Interactive Elements**: animated scanning loaders, dynamic risk meters, and neon glow effects.
- **Responsive Layout**: Fully optimized for desktop and mobile devices.

---

## 🛠️ Technology Stack

| Component | Technology | Description |
|-----------|------------|-------------|
| **Frontend** | React.js | UI Library |
| | Vite | Build Tool |
| | Tailwind CSS v4 | Styling System |
| | Framer Motion | Animations |
| | Lucide React | Iconography |
| **Backend** | Python | Primary Language |
| | FastAPI | High-performance Web Framework |
| | OpenAI SDK | Interface for OpenRouter LLMs |
| | NumPy | Numerical analysis for entropy |

---

## ⚡ Installation & Usage

### Prerequisites
- **Node.js** (v18+)
- **Python** (v3.10+)

### 1. Clone Repository
```bash
git clone https://github.com/Vyshnav-0/CyberguardX.git
cd CyberguardX
```

### 2. One-Click Start (Windows)
We have provided a convenient batch script to start both services instantly:
```bash
.\start_dev.bat
```

### 3. Manual Setup

#### Backend
```bash
cd backend
python -m venv venv
# Activate User Environment
venv\Scripts\activate
# Install Dependencies
pip install -r requirements.txt
# Run Server
uvicorn main:app --reload
```
*Runs on: `http://localhost:8000`*

#### Frontend (Terminal 2)
```bash
cd frontend
npm install
npm run dev
```
*Runs on: `http://localhost:5173`*

---

## 🧠 AI Configuration (Back-End)
The platform uses **OpenRouter** to access free-tier LLMs. The configuration is located in `backend/routers/scan.py`.

```python
# Expanded Model List for Fallback
models = [
    "google/gemini-2.0-flash-exp:free",
    "meta-llama/llama-3-8b-instruct:free",
    "mistralai/mistral-7b-instruct:free",
    "huggingfaceh4/zephyr-7b-beta:free",
    "openchat/openchat-7b:free"
]
```
*The system automatically rotates through these models if one is busy or rate-limited.*

---

## 🧪 Testing Guide

| Test | Input Data | Expected Result | Reason |
|------|------------|-----------------|--------|
| **Phishing URL** | `http://paypal-login-secure.xyz` | **Critical / High Risk** | Suspicious TLD (.xyz) + "login" keyword |
| **Safe URL** | `https://google.com` | **Safe** | Known domain, valid HTTPS, low entropy |
| **EICAR Test** | Upload `eicar.com` file | **Critical (100%)** | Signature match detected |
| **Encryption** | Upload encrypted .zip | **Suspicious** | High entropy (> 7.5) detected |

---

## 📄 License
This project is open-source and available under the MIT License.

---
*Built with ❤️ by the CyberGuardX Team*
