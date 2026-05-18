MediSense AI is a smartphone-based health screening solution designed to bring early disease detection to populations with limited access to healthcare infrastructure. It empowers frontline health workers (ASHAs) and doctors with AI-assisted diagnostics — even without internet connectivity.

---

## 🌟 Key Highlights

- 🤖 **AI-Driven Screening** — Detects anaemia, TB, diabetic retinopathy, malnutrition, and skin conditions
- 📴 **Offline-First Architecture** — Fully functional without internet; syncs when connectivity is available
- 👩‍⚕️ **Multi-Role Platform** — Separate flows for ASHA workers, doctors, and administrators
- 📊 **Real-Time Dashboard** — Admin analytics with charts, heatmaps, and risk summaries
- 🔒 **Privacy & Compliance** — Built with HIPAA/DPDP data privacy standards in mind
- 📱 **Responsive UI** — Optimized for low-end Android devices used in the field

---

## 🖥️ Screens & Modules

| Screen | Description |
|---|---|
| **Login** | Role-based authentication (ASHA, Doctor, Admin) |
| **ASHA Home** | Quick patient screening initiation for field workers |
| **Screening Flow** | Step-by-step AI-guided disease screening workflow |
| **Patient List** | View and manage all registered patients |
| **Doctor Review** | Doctors review AI findings and approve/override results |
| **Referrals** | Manage and track patient referrals to higher facilities |
| **Admin Dashboard** | Analytics, stats, heatmaps, and system overview |
| **Tech Architecture** | Interactive system architecture visualization |

---
 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 19 + TypeScript |
| **Build Tool** | Vite 7 |
| **Styling** | Tailwind CSS 4 |
| **Charts** | Recharts |
| **Icons** | Lucide React |
| **Routing** | React Router v7 |
| **Deployment** | Vercel |

---
🚀 Getting Started

```bash
# 1. Clone the repository
git clone https://github.com/vishnucs5/Medisense.git
cd Medisense

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Build for production
npm run build
```

The app will be available at `http://localhost:5173`

---

## 🎯 Target Use Case

MediSense AI is designed for **rural health workers in India** operating under the National Health Mission (NHM). The platform enables:

- **ASHA workers** to conduct screenings at the village level
- **Doctors** to remotely review cases and provide guidance
- **Administrators** to monitor coverage, risk trends, and referral outcomes

---

## 📁 Project Structure

```
medisense-ai/
├── src/
│   ├── views/          # Page-level screen components
│   ├── components/
│   │   ├── layout/     # Sidebar, TopBar
│   │   └── shared/     # Reusable UI components
│   ├── data/           # Mock data & fixtures
│   ├── types/          # TypeScript type definitions
│   └── utils/          # Utility functions
├── public/             # Static assets
└── index.html
```

---

## 👨‍💻 Author

**Vishnu CS** — [csvishnu2005@gmail.com](mailto:csvishnu2005@gmail.com)  
GitHub: [@vishnucs5](https://github.com/vishnucs5)

---

## 📄 License

This project is for educational and research purposes. All rights reserved © 2026 MediSense AI.
