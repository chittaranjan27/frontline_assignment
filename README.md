
This project is a Next.js-based frontend application built as part of the technical assessment for the Frontend Developer role at Frontlines Media.
The goal was to develop a clean, scalable, and user-friendly interface to explore a directory of companies with support for filtering, sorting, pagination, and dual view modes.

The final implementation focuses on:
High-performing UI
Modular & reusable components
Clean architecture that can easily integrate with real backend APIs


🔗 Project Links https://frontline-assignment-zeta.vercel.app/

✅ Requirements Coverage

Core Features
Fully responsive layout built with Next.js + React
Company list displayed in grid view and table view
Dynamic search, filter (industry, location), and sort options
Proper loading, empty, and error states
State handled through custom hooks
Service layer for future backend integration

Bonus Enhancements
Pagination system for smooth navigation
Sorting controls (name, employees, founded year)
Tailwind CSS + shadcn/ui for modern UI styling
Optimized with useMemo & useCallback

🌟 Feature Highlights

User Experience
Dual view toggle: Grid ↔ Table
Real-time search & advanced filtering
Sort by multiple attributes
Fully responsive for desktop → mobile

Technical Design
Custom reusable hooks for business logic
Service-based architecture for API logic
Tailwind v4 for clean, scalable styling
Strong folder structure for maintainability
Highly optimized rendering

🛠️ Tech Stack
Category	        Tool
Framework	        Next.js
UI	                React, Tailwind CSS v4, shadcn/ui
Icons	            Lucide React
State	            Custom React Hooks
Data	            Mock JSON dataset
Build & Deploy	    Vercel

⚙️ Getting Started
Prerequisites
Node.js 18+
npm / yarn / pnpm

Installation
# Clone repo
git clone https://github.com/chittaranjan27/frontline_assignment
cd frontline_assignment

# Install packages
npm install

# Run locally
npm run dev

Scripts
npm run dev
npm run build
npm run start
npm run lint


📁 Folder Structure
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── companies/
│   ├── filters/
│   └── ui/
├── hooks/
├── services/
├── lib/
└── types/

🧠 Key Architecture Decisions
Hooks-based logic — All filtering, sorting, and pagination extracted into reusable hooks
Service abstraction — Easy switch from mock data to API
Responsive-first — Tailwind breakpoints for clean scaling
Error + Empty states — Better overall UX
Scalable folder structure — Production-ready organization
