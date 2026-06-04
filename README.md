# Antigravity Resume Builder

A modern, production-ready, high-aesthetic **Resume Builder** web application built using **Next.js 16+ (App Router)**, **React 19**, **TypeScript**, **Zustand**, and **Tailwind CSS**.

---

## ✨ Features

- **Split-Screen Workspace**: Real-time side-by-side editing and layout previewing. Supports fully responsive layout switching on mobile screens.
- **4 Premium ATS-Optimized Templates**:
  - **Modern Professional**: Two-column layout with color-tracked skill meters.
  - **Executive**: Centered serif corporate layout for managers and directors.
  - **Clean Minimal**: High-aesthetic single-column layout using monospace highlights and tags.
  - **Creative Professional**: Modern startup/design design featuring colored gradients and badges.
- **Smart Summary Suggestion Assistant**: Local template-based generative tool that reads Job Title, Years of Experience, Skills, and Industry to propose 3 tailored summary drafts that can be previewed and inserted.
- **Global Persistent State**: Built on Zustand with a localStorage sync engine. Progress is saved automatically.
- **Drag-and-Drop Reordering**: Native HTML5-powered drag-and-drop reordering for work experience, skills, projects, custom items, and layout section orders. (100% compatible with React 19 and SSR).
- **JSON Backup Engine**: One-click **JSON Export** to save backups and **JSON Import** to reload saved resume configurations.
- **Confetti PDF Export**: Prints crisp, vector-sharp PDF sheets using the browser's high-fidelity printing module (optimized with A4 size standard print margins), ending with a custom confetti celebration.

---

## 🚀 Getting Started

### 1. Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed (v18+ recommended).

### 2. Installation

Clone this repository and install the dependencies:

```bash
# Install dependencies
npm install
```

### 3. Run Development Server

Start the Next.js development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

### 4. Build for Production

Compile the optimized application:

```bash
npm run build
```

---

## 📁 Project Structure

```
/src
  ├── app/
  │    ├── globals.css         # Tailwind directives and print layout CSS
  │    ├── layout.tsx          # Root App layout
  │    └── page.tsx            # Main workspace dashboard & toolbar
  ├── components/
  │    ├── common/
  │    │    └── ToastContainer.tsx   # Global animated toast container
  │    ├── editor/
  │    │    ├── EditorSidebar.tsx    # Sidebar layout routing active panels
  │    │    ├── PersonalInfoForm.tsx # Contact forms
  │    │    ├── SummaryForm.tsx      # Profile text & AI Assistant panel
  │    │    ├── ExperienceForm.tsx   # Accordions + drag-and-drop lists
  │    │    ├── EducationForm.tsx    # Academic history accordion
  │    │    ├── SkillsForm.tsx       # Range ratings + skill tags
  │    │    ├── ProjectsForm.tsx     # Project link accordion
  │    │    ├── CertificationsForm.tsx # Credentials list
  │    │    ├── LanguagesForm.tsx    # Spoken languages grid
  │    │    ├── CustomSectionsForm.tsx # Custom title section creation
  │    │    └── SectionOrderForm.tsx  # Dynamic section hierarchy reordering
  │    ├── preview/
  │    │    └── PreviewContainer.tsx  # Template chooser and react-to-print ref binder
  │    └── templates/
  │         ├── ModernTemplate.tsx
  │         ├── ExecutiveTemplate.tsx
  │         ├── CleanMinimalTemplate.tsx
  │         └── CreativeTemplate.tsx
  ├── hooks/
  │    └── useToast.ts          # Zustand-powered toast triggers (success, error)
  ├── lib/
  │    └── summarySuggestions.ts # generative rules for summaries
  ├── store/
  │    └── useResumeStore.ts    # Global Zustand store with persistence
  └── types/
       └── resume.ts            # Type declarations for resume data structures
```
