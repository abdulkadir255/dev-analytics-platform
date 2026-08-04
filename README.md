# RepoLens

A GitHub analytics dashboard that pulls complete public repository data — language distribution, commit trends, contributor stats, and repo metrics — all in one clean interface.

![RepoLens Dashboard](<img width="1366" height="768" alt="Screenshot (46)" src="https://github.com/user-attachments/assets/6f6b3873-04e7-44a9-ae64-2b52ae18e2c7" />
)

🔗 **Live Demo:** [repolens-rho.vercel.app](https://repolens-rho.vercel.app/)
📦 **Repository:** [github.com/abdulkadir255/dev-analytics-platform](https://github.com/abdulkadir255/dev-analytics-platform)

---

## ✨ Features

- 🔍 **Full Repo Data** — search any public GitHub repository and pull its complete data
- 📊 **Language Distribution** — visual breakdown of languages used in a repo
- 📈 **Commit Trends** — track commit activity over time with charts
- 👥 **Contributors** — view contributors and their individual commit counts
- 📌 **Repo Stats at a Glance** — network forks, subscribers, primary language, and watchers
- 🌗 **Dark Mode** support

---

## 🛠️ Tech Stack

**Frontend:** React, TypeScript, Redux Toolkit (RTK Query), Tailwind CSS, Framer Motion, Recharts, Vite, shadcn/ui
**Backend:** Node.js, Express, GitHub REST API
**Deployment:** Vercel

![React](https://img.shields.io/badge/React-20232A?style=flat&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat&logo=typescript&logoColor=white)
![Redux Toolkit](https://img.shields.io/badge/Redux%20Toolkit-764ABC?style=flat&logo=redux&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-38B2AC?style=flat&logo=tailwind-css&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat&logo=node.js&logoColor=white)

---

## 📦 Installation

Clone the repo:

```bash
git clone https://github.com/abdulkadir255/dev-analytics-platform.git
cd dev-analytics-platform
```

**Backend setup:**

```bash
cd backend
npm install
npm run dev
```

**Frontend setup:**

```bash
cd ..
npm install
npm run dev
```

> App will run on `http://localhost:5173` (frontend) with the backend on `http://localhost:5000`.

---

## 🔑 Environment Variables

**Backend** (`backend/.env`):

```env
PORT=5000
GITHUB_TOKEN=your_github_personal_access_token
```

**Frontend** (`.env`):

```env
VITE_API_URL=http://localhost:5000/api/github/
```

> Get your `GITHUB_TOKEN` from [GitHub Developer Settings → Personal Access Tokens](https://github.com/settings/tokens). Needed to avoid GitHub API rate limits.

---

## 📁 Folder Structure

```
GitDev/
├── backend/
│   ├── routes/
│   │   └── github.js
│   ├── .env
│   ├── server.js
│   └── vercel.json
│
├── src/
│   ├── app/
│   │   └── store.ts              # Redux store config
│   ├── components/
│   │   ├── charts/                # Chart components (language, commits)
│   │   ├── ui/                    # shadcn/ui base components
│   │   ├── Ui-Boxes/
│   │   │   ├── CommitBox/
│   │   │   ├── Contributions/
│   │   │   ├── Footer/
│   │   │   ├── GitCartInfo/
│   │   │   ├── Header/
│   │   │   ├── HeroSection/
│   │   │   ├── Input/
│   │   │   └── LanguageBox/
│   │   └── Alert.tsx
│   ├── features/
│   │   ├── analytics/             # RTK Query API slice for GitHub data
│   │   ├── filters/
│   │   ├── selectedRepoSlice/
│   │   └── unites/
│   ├── lib/
│   │   └── utils.ts
│   ├── Skeletons/                 # Loading skeleton components
│   ├── DarkMode.tsx
│   ├── IconBox.tsx
│   ├── animations.ts              # Framer Motion animation configs
│   ├── App.tsx
│   └── main.tsx
│
├── .env
├── components.json                # shadcn/ui config
├── vite.config.ts
└── package.json
```

---

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Runs the frontend in development mode |
| `npm run build` | Builds the frontend for production |
| `npm run lint` | Runs ESLint checks |

*(Backend: `npm run dev` inside `/backend` starts the Express server)*

---

## 🤝 Contributing

1. Fork the repo
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License.

---

## 👤 Author

**Abdul Kadir**
- GitHub: [@abdulkadir255](https://github.com/abdulkadir255)
