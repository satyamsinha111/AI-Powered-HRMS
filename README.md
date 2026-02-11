# HRMS Frontend

A minimal, Apple-inspired HRMS (Human Resource Management System) frontend built for evaluating UI/UX design and information architecture.

## Overview

This is a frontend-only application with no backend, APIs, or authentication. All data is static and stored in TypeScript files. The focus is on clean design, usability, and role-based UI perspectives.

## Tech Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS**
- No UI libraries (custom components only)

## Design Philosophy

- Apple-inspired minimalism
- Calm, professional, whitespace-heavy UI
- Neutral color palette (light mode)
- Clean typography, consistent spacing
- Enterprise software aesthetic
- Tables over cards
- Explicit, boring labels (no marketing copy)

## Features

### Role-Based Views

Switch between three roles using the header dropdown:

- **HR** - Full access to all employee data, leave approvals, and hiring
- **Manager** - Team-focused views for attendance, leave approvals
- **Employee** - Personal dashboard with attendance and leave

### Pages

1. **Dashboard** - Role-aware homepage with relevant information
2. **Employees** - List and detail views of all employees
3. **Attendance** - Time tracking records
4. **Leave** - Leave requests and balances
5. **Hiring** - Resume review with AI analysis (dummy)
6. **Documents** - Employee documents and policies

## Project Structure

```
Frontend/
├── app/                    # Next.js app router pages
│   ├── attendance/
│   ├── documents/
│   ├── employees/
│   │   └── [id]/          # Employee detail page
│   ├── hiring/
│   ├── leave/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx           # Dashboard
├── components/            # Reusable UI components
│   ├── Badge.tsx
│   ├── Button.tsx
│   ├── Header.tsx
│   ├── Input.tsx
│   ├── Modal.tsx
│   ├── Select.tsx
│   ├── Sidebar.tsx
│   ├── Table.tsx
│   └── Tabs.tsx
├── contexts/              # React contexts
│   └── RoleContext.tsx    # Role switching state
├── data/                  # Static dummy data
│   ├── attendance.ts
│   ├── documents.ts
│   ├── employees.ts
│   ├── leaves.ts
│   └── resumes.ts
├── types/                 # TypeScript type definitions
│   └── index.ts
└── tailwind.config.ts     # Design tokens
```

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Dummy Data

All data uses realistic Indian names, dates, and company roles. Data files are in `/data`:

- **employees.ts** - 13 employees across departments
- **attendance.ts** - Sample attendance records
- **leaves.ts** - Leave requests and balances
- **resumes.ts** - Candidate applications with AI scores
- **documents.ts** - Employee documents and policies

## UI Components

All components are custom-built with Tailwind CSS:

- **Button** - Primary, secondary, ghost variants
- **Input** - Text input with label and error states
- **Select** - Dropdown with label
- **Table** - Data table with optional row click
- **Modal** - Overlay dialog with header and footer
- **Tabs** - Tab navigation with content panels
- **Badge** - Status indicators with color variants

## Design Tokens

Defined in `tailwind.config.ts`:

- **Colors**: Neutral palette (50-900) + status colors
- **Typography**: System fonts, 6 size scales
- **Spacing**: Extended with 18 and 22

## Role Switching

The app simulates different users based on selected role:

- **HR** → Sneha Reddy (emp004)
- **Manager** → Priya Sharma (emp010)
- **Employee** → Rajesh Kumar (emp001)

Role state is managed via React Context and persists during the session.

## Notes

- No backend or API calls
- No real authentication
- No data persistence
- UI evaluation only
- Light mode only (for now)

## License

Proprietary
