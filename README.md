# Paediatrics 1 Revision App

A comprehensive mobile-first MCQ application for Paediatrics 1 Revision, designed to help students master pediatrics concepts through real-time interactive assessment and detailed explanations. Authored by mulwa.

## Features

- **Progress Tracking:** Live progress bar and detailed statistics (Total answered, correct, incorrect, remaining).
- **Filtering System:** Select questions by type ('Recall', 'Critical') or state ('Unanswered', 'Review Wrong').
- **Detailed Explanations:** Explanations and specific Exam Approach Tips for every single question.
- **Responsive Design:** A polished, mobile-first design implemented using Tailwind CSS.
- **Performance Optimized:** Uses React hooks like `useMemo` to efficiently compute metrics without unnecessary re-renders.

## Project Structure

- `/src/App.tsx`: Main application component, managing state, filtering, and stats.
- `/src/components/QuestionCard.tsx`: The primary UI component for rendering individual MCQ questions, handling selection state and showing explanations. *(Defined inside App.tsx for simplicity).*
- `/src/data/`: Module-based classification of MCQ data, aggregated and exported.
- `/src/types.ts`: TypeScript definitions for the MCQ data objects.

## Technology Stack

- **React 19**
- **Vite**
- **Tailwind CSS**
- **TypeScript**
- Icons by **Lucide React**

## Scripts

- Ensure you have `npm` or `yarn` installed.
- `npm run dev` to start the development environment on port 3000.
- `npm run build` to generate static assets for production deployment in `dist/`.

## Author

mulwa
