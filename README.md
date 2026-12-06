<div align="center">

# 🎯 AI Career Mentor

### Full-Stack AI Career Guidance Platform

*Resume scoring • Skill gap analysis • Interview prep • Personalised advice*

![Python](https://img.shields.io/badge/Python-3.10-3776AB?style=for-the-badge&logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white)
![LangChain](https://img.shields.io/badge/LangChain-1C3C3C?style=for-the-badge)
![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![OpenAI](https://img.shields.io/badge/GPT--4o--mini-412991?style=for-the-badge&logo=openai&logoColor=white)
![Status](https://img.shields.io/badge/Status-In%20Development-F59E0B?style=for-the-badge)

[🌐 Live Demo](TODO-add-render-link) • [✨ Features](#-features) • [🧠 How It Works](#-how-it-works) • [🚀 Quick Start](#-quick-start) • [📸 Screenshots](#-screenshots)

</div>

---

> [!NOTE]
> **⏳ Live demo tip:** Hosted on Render's free tier, so the first load may take about a minute to wake up.

> [!IMPORTANT]
> **🚧 Work in progress:** New features are still being added.

---

## 📌 At a Glance

| | |
|---|---|
| 🎯 **Goal** | Personalised career guidance for students |
| 🧠 **AI approach** | RAG + Chain-of-Thought with LangChain |
| 🔎 **Knowledge** | FAISS vector store |
| 🤖 **Model** | OpenAI GPT-4o-mini |
| 🖥️ **Frontend** | React + Vite |

---

## ✨ Features

| | Feature | What it does |
|---|---|---|
| 📄 | **Resume Scoring** | Scores a resume and explains the result |
| 🧭 | **Skill Gap Analysis** | Compares your skills with a target role |
| 🎤 | **Interview Questions** | Generates role-specific questions |
| 🧠 | **RAG + CoT Pipeline** | Retrieval plus step-by-step reasoning |
| 🧙 | **Onboarding Wizard** | Collects your profile before chatting |
| 💬 | **Multi-page Chat** | Markdown-rendered AI responses |

---

## 🧰 Tech Stack

| Layer | Technology |
|---|---|
| ⚡ Backend | Python, FastAPI |
| 🔗 AI Pipeline | LangChain, RAG, Chain-of-Thought |
| 🔎 Vector Store | FAISS (TODO: embedding model) |
| 🤖 LLM | OpenAI GPT-4o-mini |
| 🎨 Frontend | React, Vite |
| ☁️ Deployment | Render |

---

## 🧠 How It Works

```mermaid
flowchart LR
    A["🧙 Profile onboarding"] --> B["⚡ FastAPI"]
    B --> C["🔎 FAISS retrieval"]
    C --> D["🔗 LangChain + Chain-of-Thought"]
    D --> E["🤖 GPT-4o-mini"]
    E --> F["💬 React chat (markdown)"]
```

---

## 🔌 API Endpoints

| Method | Endpoint | Purpose |
|:---:|---|---|
| `POST` | TODO: `/resume/score` | 📄 Score a resume |
| `POST` | TODO: `/skills/gap` | 🧭 Skill gap analysis |
| `POST` | TODO: `/interview/questions` | 🎤 Interview questions |
| `POST` | TODO: `/chat` | 💬 Career chat |

> TODO: replace with your real routes. Interactive docs are served at `/docs`.

---

## 🚀 Quick Start

**1️⃣ Clone**
```bash
git clone https://github.com/Sujith-2027/career-mentor-chatbot.git
cd career-mentor-chatbot
```

**2️⃣ Backend**
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```
Create `backend/.env` *(never commit it)*:
```
OPENAI_API_KEY=your_key_here
```

**3️⃣ Frontend**
```bash
cd frontend
npm install
npm run dev
```
Create `frontend/.env`:
```
VITE_API_URL=http://localhost:8000
```

🌍 App: `http://localhost:5173`

> TODO: adjust folder names and the `main:app` module to match your repo.

---

<details>
<summary>📁 <b>Project Structure</b> (click to expand)</summary>

```
career-mentor-chatbot/
├── TODO: backend/
│   ├── main.py          # FastAPI app
│   ├── chains/          # LangChain chains
│   ├── data/            # Knowledge base
│   └── requirements.txt
└── TODO: frontend/
    ├── src/             # React pages and components
    └── package.json
```

</details>

---

## 📸 Screenshots

| 🧙 Onboarding | 💬 Chat | 📄 Resume Score |
|:---:|:---:|:---:|
| ![Onboarding](docs/onboarding.png) | ![Chat](docs/chat.png) | ![Resume](docs/resume.png) |

> TODO: add images to a `docs/` folder.

---

## 🗺️ Roadmap

- [x] RAG + Chain-of-Thought pipeline
- [x] Resume scoring, skill gap and interview endpoints
- [x] React onboarding and chat UI
- [ ] TODO: next feature (e.g. answer evaluation, saved history, auth)

---

## 👨‍💻 Author

**Sujith Thevar**

[![GitHub](https://img.shields.io/badge/GitHub-Sujith--2027-181717?style=flat-square&logo=github)](https://github.com/Sujith-2027) [![LinkedIn](https://img.shields.io/badge/LinkedIn-sujith--thevar-0A66C2?style=flat-square&logo=linkedin)](https://linkedin.com/in/sujith-thevar)

<div align="center">

⭐ *If you found this useful, consider starring the repo!* ⭐

</div>
