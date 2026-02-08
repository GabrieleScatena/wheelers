# Wheelers Studios

## Project Overview

"Wheelers Studios" is a web-based tool designed to help users draw and manage annotations (currently rectangles and circles) directly on an image. 

## Getting Started

To get started with the Wheelers Studios on your local machine, follow these simple steps.

### Prerequisites

You'll need **Node.js (version 22 or higher)** and `npm` installed on your system.

### Installation

1.  **Clone the repository:**
    git clone [url]
    cd Wheelers

2.  **Install dependencies:**
    npm install

### Running the Application

- **Development Server:**
  npm run dev
  This command starts a development server with hot module replacement. Open your web browser and navigate to `http://localhost:5173` (or the address displayed in your terminal).

- **Run End-to-End Tests:**
  npm run cy:open
  This command opens the Cypress test runner, allowing you to execute end-to-end tests.

## Key Features

- **Interactive Drawing:** Easily draw rectangular and circular annotations directly on an image.
- **Live Preview:** See your shapes as you draw them with a real-time preview.
- **Labeling System:** Add descriptive labels to each annotation to categorize or explain its purpose.
- **Hover Highlighting:** Annotations light up when you hover over them (in selection mode) for quick identification.
- **Edit & Delete:** Quickly modify an annotation's label or remove it from the image.
- **Session Saving:** Your can save your work to your browser's local storage, so you can close the app and pick up right where you left off.
- **Clear Session:** A dedicated button to clear all annotations and start fresh.

## Project Structure

The project is organized into the following main directories:

- `public/`: Contains static assets like images that are served directly.
- `src/`: Contains the main source code for the application.
  - `components/`: Reusable UI components.
    - `pageComponents/`: Components specific to a particular page.
    - `UI/`: General-purpose UI components (e.g., buttons, shapes).
  - `hooks/`: Custom React hooks that encapsulate complex logic.
  - `interfaces/`: TypeScript interfaces for data structures.
  - `store/`: Redux Toolkit slices and store configuration.
  - `utils/`: Utility functions.
- `cypress/`: Contains end-to-end tests written with Cypress.

## Design Decisions

- **User Interface:** The UI is designed to be clean and intuitive, with a focus on direct interaction with the image canvas.
- **React & TypeScript:** The application is built with React 19 and TypeScript for a modern, type-safe development experience.
- **Redux Toolkit for State Management:** Redux Toolkit is used for centralized state management, making it easier to handle complex interactions and data flow.
- **Tailwind CSS for Styling:** Tailwind CSS allows for rapid UI development with a utility-first approach.
- **Normalized Coordinates:** Annotation positions and sizes are stored using normalized coordinates (values between 0 and 1) to ensure they scale correctly with the image size.
- **Custom Hooks for Logic Encapsulation:** The `useAnnotations` hook encapsulates the logic for drawing, mouse events, and state management, keeping the components clean and focused on rendering.

## Tech Stack

- **Frontend Framework:** React 19
- **Build Tool/Dev Server:** Vite
- **Language:** TypeScript
- **State Management:** Redux Toolkit
- **Styling:** Tailwind CSS
- **Testing:** Cypress
- **Icons:** Lucide React
- **Utility:** `uuid` for unique ID generation
