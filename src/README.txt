UPSC DASHBOARD — COMPONENT REFACTOR

Files:
- App.tsx: Main dashboard controller (state, event handlers, layout orchestration)
- data/index.ts: Subject chapter lists, groups, topic data, subject metadata and storage helpers
- types/index.ts: Shared TypeScript types
- components/StatCard.tsx: Reusable progress/stat card
- components/ChapterNotebook.tsx: Chapter notes editor, formatting tools and drawing canvas
- App.css: Keep your existing App.css in the same project root; the original CSS class names are preserved.

How to use:
1. Copy the contents of this folder into your React + TypeScript project's src folder.
2. Keep your existing src/App.css unchanged.
3. Ensure your entry point imports App from './App'.
4. Run the project and check the browser console for any TypeScript/build errors.

Note:
The App component remains the controller for shared state. This keeps localStorage, subject switching,
revision tracking and autosave behaviour in one place while extracting the reusable UI and data layers.
