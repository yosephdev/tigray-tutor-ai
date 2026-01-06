# Tigray Tutor AI – መምህር ትግራይ

<div align="center">

[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![Firebase](https://img.shields.io/badge/Firebase-Auth-orange?style=for-the-badge&logo=firebase)](https://firebase.google.com/)

**A Ternafit Project**

</div>

---

Tigray Tutor AI is an **early-stage** AI-powered educational platform designed to support Tigrinya-speaking learners using conversational tutoring aligned with the Tigray regional curriculum.

The project focuses on **language-accessible learning**, **diaspora education**, and future expansion into offline-first and teacher-led tools.

🌐 **Planned Deployment:** `tutor.ternafit.org`  
🏛 **Platform Owner:** Ternafit

---

## 🎯 Project Purpose

Many Tigrinya-speaking students lack access to learning tools in their mother tongue. Tigray Tutor AI aims to:

- **Support students** with AI-assisted explanations in Tigrinya
- **Preserve and strengthen** Tigrinya language use in education
- **Provide a foundation** for teacher-supported digital learning in Tigray and the diaspora

---

## ✅ Current Features (Implemented)

### Core
- 💬 **AI-powered chat tutor** using Google Gemini
- 🗣 **Tigrinya-first interaction** (with optional English support)
- 🔐 **User authentication** (Firebase-based)
- 📱 **Responsive web interface** (mobile + desktop)
- 🌙 **Dark / light mode**
- ⚡ **Built with Next.js 14** (App Router)

### Technical
- Firebase Authentication & Firestore
- Google Gemini API (Flash model)
- Tailwind CSS UI
- Deployed on Vercel (development)

---

## 🚧 Features in Development / Planned

These are **not fully implemented yet**, but part of the roadmap:

| Feature | Status |
|---------|--------|
| 📚 Structured lessons by subject & grade | In Progress |
| 📄 PDF lesson upload and AI-assisted explanations | Planned |
| 📊 Student progress tracking | Planned |
| 👩‍🏫 Teacher/Admin dashboard | In Progress |
| 📦 Offline-first / PWA support | Planned |
| 🎤 Voice input/output (Tigrinya) | Planned |
| 👨‍👩‍👧 Parent / teacher monitoring tools | Future |

---

## 👥 Target Users

- **Primary:** Tigrinya-speaking students (Grades 5–12)
- **Secondary:** Teachers and community educators
- **Tertiary:** Tigrinya diaspora families (EU, US, Middle East)

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | Next.js 14, TypeScript |
| Auth & DB | Firebase (Auth, Firestore) |
| AI | Google Gemini API |
| Styling | Tailwind CSS |
| Hosting | Vercel |
| Planned | PWA, offline caching, role-based access |

---

## 🧭 Project Status

| Phase | Status |
|-------|--------|
| 🟢 Proof-of-concept | Complete |
| 🟡 MVP restructuring | In progress |
| 🔴 Teacher tools & offline support | Planned |

> This project is under active development and is open to **collaboration**, **funding**, and **institutional support**.

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Firebase project
- Google Gemini API key

### Installation

```bash
# Clone the repository
git clone https://github.com/yosephdev/tigray-tutor-ai.git
cd tigray-tutor-ai

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Fill in your API keys

# Run development server
npm run dev
```

### Environment Variables

See `.env.example` for required variables:
- `NEXT_PUBLIC_FIREBASE_*` - Firebase client config
- `FIREBASE_*` - Firebase admin SDK
- `GOOGLE_GEMINI_API_KEY` - Gemini API key

---

## 📁 Project Structure

```
app/
├── (app)/           # Student pages (protected)
├── admin/           # Admin dashboard
├── teacher/         # Teacher dashboard
├── auth/            # Authentication
└── api/             # API routes

lib/
├── firebase/        # Firebase services
├── firestore/       # Data models & operations
└── ai/              # Gemini integration
```

---

## 🤝 Ownership & Governance

Tigray Tutor AI is developed and maintained under **Ternafit**, a community-oriented initiative focused on:
- Education
- Digital inclusion
- Cultural preservation

---

## 📄 License

MIT License - see [LICENSE](LICENSE)

---

## 📞 Contact

- **Project:** [Tigray Tutor AI](https://tutor.ternafit.org)
- **Organization:** [Ternafit](https://ternafit.org)
- **Support:** support@ternafit.org

---

<div align="center">

**ንህዝቢ ትግራይ ትምህርቲ ብፍቕሪ ተሰሪሑ**

Built with ❤️ for the Tigray educational community

</div>
