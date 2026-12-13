# CareerTrack AI

A career management platform built with React and TypeScript to help job seekers organize, track and analyze their job applications.

## About the Project

CareerTrack AI is an ongoing personal portfolio project focused on modern frontend architecture, type-safe development, reusable components and software engineering best practices.

The long-term goal is to develop a full-stack application with AI-powered career insights.

## Implemented Features

- Track multiple job applications.
- Update application statuses dynamically.
- Edit and validate salary information.
- View real-time dashboard statistics.
- Analyze application status and work mode distribution.
- Calculate the percentage of applications in the interview stage.
- Manage missing and optional application data.

## Technology Stack

| Technology | Purpose |
|---|---|
| React | Component-based user interface |
| TypeScript | Type-safe application development |
| Vite | Development and build tooling |
| CSS | Application styling |
| ESLint | Code quality |
| Git & GitHub | Version control |

## Technical Concepts Demonstrated

- TypeScript interfaces, union types and generics
- TypeScript Record utility type
- React hooks and state management
- Reusable components and typed props
- Callback props and lifting state up
- Controlled inputs and validation
- Immutable object and array updates
- Derived state
- Array methods: map, filter and reduce
- Separation of concerns

## Project Architecture

```text
src/
├── components/
│   ├── DashboardStats.tsx
│   └── JobCard.tsx
├── data/
│   └── mockApplications.ts
├── types/
│   └── application.ts
├── App.tsx
├── App.css
├── index.css
└── main.tsx
```

## Getting Started

Clone the repository:

```bash
git clone https://github.com/rajeevaabhignya/careertrack-ai.git
cd careertrack-ai
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build the application:

```bash
npm run build
```

Run code quality checks:

```bash
npm run lint
```

## Development Roadmap

- [x] React and TypeScript project initialization
- [x] Type-safe application data models
- [x] Reusable job card components
- [x] Application status and salary management
- [x] Interactive dashboard statistics
- [ ] Add and delete applications
- [ ] Search, filtering and sorting
- [ ] Responsive UI with Tailwind CSS
- [ ] Kanban board
- [ ] REST API integration
- [ ] PostgreSQL database
- [ ] Authentication and authorization
- [ ] AI-powered job description analysis
- [ ] Automated testing
- [ ] Docker and CI/CD
- [ ] Production deployment

## Current Development Status

This project is under active development. It currently uses fictional mock application data and in-memory React state. Changes are reset when the application reloads.

## Learning Objectives

This project applies and extends knowledge acquired through the following LinkedIn Learning courses:

- React: Using TypeScript
- TypeScript for JavaScript Developers
- AI for React Developers — planned practical application

## Author

Rajeeva Abhignya Pamidikalwa

React Frontend Developer | Web Developer | M.Sc. Computer Science