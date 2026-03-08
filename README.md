# EduSched - AI-Powered Academic Scheduler

An AI-powered academic scheduling platform built with **React**, **Vite**, and **Tailwind CSS** that helps educational institutions manage timetables, faculty workloads, and class substitutions.

## ✨ Features

- **Dashboard** — Overview with quick stats, AI insights, and upcoming classes
- **AI Schedule Generator** — Generates optimized, conflict-free timetables using AI
- **Faculty Management** — Add and manage faculty members with department filtering
- **Classroom Management** — Track available classrooms, capacity, and equipment
- **Subject Management** — Organize subjects by department, semester, and section
- **Student Management** — Manage student records with batch and section assignments
- **Master Timetable** — Weekly timetable grid view with all scheduled classes
- **Substitution Management** — Find substitute faculty with AI-powered suggestions
- **Workload Viewer** — Visual analysis of faculty workload with utilization tracking
- **CSV Data Upload** — Bulk import data from CSV files for any entity

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React 18 | UI framework |
| Vite 6 | Build tool & dev server |
| Tailwind CSS 3 | Utility-first styling |
| React Router v6 | Client-side routing |
| Lucide React | Icon library |
| localStorage | Client-side data persistence |

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18 or higher)
- **npm** (v9 or higher)

### Installation

```bash
# Navigate to the project directory
cd edusched

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Production Build

```bash
npm run build
npm run preview
```

## 📁 Project Structure

```
edusched/
├── index.html                  # HTML entry point
├── package.json                # Dependencies & scripts
├── vite.config.js              # Vite configuration
├── tailwind.config.js          # Tailwind CSS configuration
├── postcss.config.js           # PostCSS configuration
├── CHANGES.txt                 # Detailed change log
├── Entities/                   # JSON schema definitions (reference)
│   ├── Classroom
│   ├── Faculty
│   ├── Schedule
│   ├── Student
│   ├── Subject
│   └── Substitution
└── src/
    ├── main.jsx                # React entry point
    ├── App.jsx                 # Route definitions
    ├── Layout.jsx              # Main sidebar layout
    ├── index.css               # Global styles with Tailwind
    ├── utils.js                # Utility functions
    ├── entities/               # localStorage-based data layer
    │   ├── all.js              # Entity class + all exports
    │   ├── Faculty.js
    │   ├── Classroom.js
    │   ├── Subject.js
    │   ├── Schedule.js
    │   ├── Student.js
    │   └── Substitution.js
    ├── integrations/
    │   └── Core.js             # Mock AI and integration functions
    ├── components/
    │   ├── AppContext.jsx       # Global state (dept, semester, section)
    │   ├── ui/                  # Reusable UI components
    │   │   ├── button.jsx
    │   │   ├── badge.jsx
    │   │   ├── card.jsx
    │   │   ├── select.jsx
    │   │   ├── progress.jsx
    │   │   ├── input.jsx
    │   │   ├── label.jsx
    │   │   ├── switch.jsx
    │   │   └── checkbox.jsx
    │   ├── dashboard/
    │   │   ├── AIInsights.jsx
    │   │   ├── QuickStats.jsx
    │   │   ├── RecentActivity.jsx
    │   │   └── UpcomingClasses.jsx
    │   ├── management/
    │   │   └── DataUploader.jsx
    │   └── scheduler/
    │       ├── GenerationSteps.jsx
    │       ├── OptimizationSettings.jsx
    │       └── SchedulePreview.jsx
    └── pages/
        ├── Dashboard.jsx
        ├── ScheduleGenerator.jsx
        ├── Faculty.jsx
        ├── Classrooms.jsx
        ├── Subjects.jsx
        ├── Students.jsx
        ├── Timetable.jsx
        ├── Substitutions.jsx
        ├── WorkloadViewer.jsx
        ├── MySchedule.jsx
        └── StudentTimetable.jsx
```

## 📝 Data Storage

All data is stored in the browser's **localStorage**. Each entity type has its own storage key:
- `edusched_Faculty`
- `edusched_Classroom`
- `edusched_Subject`
- `edusched_Schedule`
- `edusched_Student`
- `edusched_Substitution`

Data persists across page refreshes but is browser-specific. To reset, clear localStorage in your browser's developer tools.

## 🔧 Available Entity Operations

Each entity supports:
- `list()` — Get all records
- `filter(criteria)` — Filter by field values (supports `$in` operator)
- `create(data)` — Create a single record
- `bulkCreate(records)` — Create multiple records at once
- `update(id, data)` — Update a record by ID
- `delete(id)` — Delete a record by ID

## 📄 License

This project is for educational purposes.
