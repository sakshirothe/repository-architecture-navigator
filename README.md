# Repository Architecture Navigator

A polished React + Vite frontend prototype for a hackathon AI developer tool.  
This UI helps users understand any GitHub repository through architecture insights, high-impact files, onboarding flow, AI file summaries, and repo Q&A.

## Tech Stack

- React (Vite)
- Tailwind CSS
- Lucide React icons

## Features Implemented

- Landing header and product pitch
- GitHub repository URL input with validation
- Analyze flow simulation with loading state
- Responsive dashboard with:
  - Repository overview stats
  - Architecture graph placeholder with nodes and dependency links
  - High-impact files with severity badges
  - Highlighted onboarding path with ordered steps
  - File explorer and AI summary panel
  - Ask-the-repo input with mock answers
- Sidebar anchor navigation
- Responsive layout for mobile + desktop
- Smooth transitions and hover effects
- Realistic mock data in separate data file

## Project Structure

```txt
src/
  assets/
  components/
    AskRepoPanel.jsx
    Dashboard.jsx
    FileExplorer.jsx
    FileSummaryPanel.jsx
    Footer.jsx
    GraphPanel.jsx
    HeroSection.jsx
    HighImpactFiles.jsx
    LoadingScreen.jsx
    Navbar.jsx
    OnboardingPath.jsx
    OverviewCard.jsx
    RepoInput.jsx
    SidebarNav.jsx
  data/
    mockData.js
  pages/
    HomePage.jsx
  utils/
    validation.js
  App.jsx
  index.css
  main.jsx
```

## Run Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start dev server:
   ```bash
   npm run dev
   ```
3. Open the local URL shown by Vite (usually `http://localhost:5173`)

## Notes

- This project uses mock data only and has no backend integration yet.
- The UI is ready for API wiring in a next step.
