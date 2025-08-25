# dBOOK – Polkadot Grant Frontend

🚀 Frontend interface for the **[dBOOK Polkadot Grant Project](https://github.com/Polkadot-Fast-Grants/apply/blob/master/applications/dBOOK.md)**.  
This repository contains the user-facing components demonstrating conversational intent-to-execution flows and asset transfers on Polkadot.



## 📌 Overview

This frontend is part of the [Polkadot Fast Grants](https://github.com/Polkadot-Fast-Grants) program and is built to:

- Allow users to interact with Polkadot via a simple chat-based interface.
- Demonstrate **intent resolution**: converting natural language queries into on-chain actions.
- Showcase **native DOT transfers** on Polkadot parachains.


## 🏗 Tech Stack

- [Vite](https://vitejs.dev/) – Build tool
- [React](https://react.dev/) – Frontend framework
- [TypeScript](https://www.typescriptlang.org/) – Static typing
- [TailwindCSS](https://tailwindcss.com/) – Styling
- [Polkadot.js API](https://polkadot.js.org/docs/) – Blockchain interaction
- [TanStack Query](https://tanstack.com/query) – Data fetching & caching



## 📂 Project Structure

```text
polkadot-wallet/
├── public/                 # Static public assets
├── src/                    # Application source code
│   ├── apis/               # API service layer (backend calls)
│   ├── assets/             # Images, icons, and static assets
│   ├── components/         # Reusable UI components
│   ├── context/            # React Context providers for global state
│   ├── data/               # Static data files
│   ├── hooks/              # Custom React hooks
│   ├── layouts/            # Layout components (shared page wrappers)
│   ├── pages/              # Route-level components
│   ├── util/               # Utility/helper functions
│   ├── App.css             # Global styles for App component
│   ├── App.tsx             # Root application component
│   ├── index.css           # Tailwind + global CSS imports
│   ├── main.tsx            # Application entry point (ReactDOM.createRoot)
│   ├── Providers.tsx       # Wrapper for global providers (Theme, Query, Context, etc.)
│   └── vite-env.d.ts       # Vite TypeScript environment definitions
│
├── .gitignore              # Git ignored files
├── eslint.config.js        # ESLint configuration
├── index.html              # HTML entry file (Vite mount point)
├── package.json            # Project metadata and dependencies
├── package-lock.json       # Lockfile (npm)
├── postcss.config.mjs      # PostCSS configuration
├── README.md               # Project documentation
├── tailwind.config.js      # TailwindCSS configuration
├── tsconfig.json           # TypeScript base configuration
├── tsconfig.app.json       # TypeScript app-specific config
├── tsconfig.app.tsbuildinfo# TypeScript build info (cache)
└── tsconfig.node.json      # TypeScript config for Node scripts
```

## ⚡ Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/dbooklabs/polkadot_frontend
cd polkadot_frontend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run locally

```bash
npm run dev
```

## 🔑 Features Implemented
- [x] Polkadot wallet connection  
- [x] Call backend intent api
- [x] Sign & broadcast transactions  

## 👛 Wallets Tested
- [SubWallet](https://subwallet.app) (Chrome Extension)


## 🌐 Live Deployment
The latest version of this frontend is deployed at:  
👉 [https://polkadot.nomo.now](https://polkadot.nomo.now)