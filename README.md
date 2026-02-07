# Wheelers Studios

## Project Overview

"Wheelers Studios" is a web-based tool designed to help users draw and manage annotations (currently rectangles and circles) directly on an image. Built with modern web technologies, it provides a smooth experience for marking up images and keeping track of specific points of interest.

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

*   **Development Server:**
    npm run dev
    
    This command starts a development server with hot module replacement. Open your web browser and navigate to `http://localhost:5173` (or the address displayed in your terminal).

*   **Production Build:**
    npm run build
    
    Creates an optimized production-ready build of the application in the `dist/` folder.

*   **Preview Production Build:**
    npm run preview
    
    Serves the locally built production application for testing purposes.

## Key Features

*   **Interactive Drawing:** Easily draw rectangular and circular annotations directly on an image.
*   **Live Preview:** See your shapes as you draw them with a real-time preview.
*   **Labeling System:** Add descriptive labels to each annotation to categorize or explain its purpose.
*   **Hover Highlighting:** Annotations light up when you hover over them (in selection mode) for quick identification.
*   **Edit & Delete:** Quickly modify an annotation's label or remove it from the image.
*   **Automatic Session Saving:** Your work is automatically saved to your browser's local storage, so you can close the app and pick up right where you left off.
*   **Clear Session:** A dedicated button to clear all annotations and start fresh.

## How It Works

When you first open the app, it checks your browser's local storage for any previously saved annotations and loads them onto the canvas, letting you resume your work.
You can select drawing tools (rectangle or circle) from the toolbar. Once a tool is active, clicking and dragging on the image allows you to draw a new shape. As you draw, you'll see a live preview of your annotation.
After completing a shape, a small dialog pops up, prompting you to enter a label. This label helps identify what the annotation represents.
Switch to the "SELECT" tool to interact with existing annotations. Hovering over a shape will highlight it, and clicking it will bring up a modal where you can edit its label or delete the annotation.
All your annotations are automatically saved as you make changes, so you don't have to worry about losing your progress. If you wish to clear all annotations, a "Clear Session" button is available in the toolbar.

## Design Decisions

*   **User Interface:** I've opted for a clean, intuitive interface. The main interaction happens directly on the image canvas, supported by a straightforward toolbar.
*   **React & TypeScript:** The application is built with React 19 and TypeScript.
*   **Redux Toolkit for State Management:** For managing the application's state (like annotations, active tools, and selections), Redux Toolkit was chosen. It provides a predictable and centralized way to manage data, making complex interactions easier to handle and debug.
*   **Tailwind CSS for Styling:** Tailwind CSS allows for rapid UI development with a utility-first approach. This keeps the styling consistent across the application and enables quick adjustments without writing extensive custom CSS.
*   **Normalized Coordinates:** All annotation positions and sizes are stored using normalized coordinates (values between 0 and 1). This ensures that annotations scale correctly and look consistent regardless of the image's actual pixel dimensions or screen size.
*   **Component Organization:** The codebase is organized logically, with UI components, page-specific components, and shared utilities (like custom hooks and interfaces) in dedicated folders. This promotes modularity, reusability, and makes it easier for new developers to understand the project structure.
*   **Custom Hooks for Logic Encapsulation:** Complex logic related to drawing, mouse events, and interaction with the Redux store is encapsulated within a custom `useAnnotations` hook. This keeps components clean and focused on rendering, while centralizing reusable stateful logic.

## Tech Stack

*   **Frontend Framework:** React 19
*   **Build Tool/Dev Server:** Vite
*   **Language:** TypeScript
*   **State Management:** Redux Toolkit
*   **Styling:** Tailwind CSS
*   **Icons:** Lucide React
*   **Utility:** `uuid` for unique ID generation

## Development Notes

The code follows modern React best practices, leveraging functional components and hooks for state and side effects. TypeScript typing is used extensively to catch bugs at compile time and improve code reliability. Comments explain the "why" behind significant decisions, rather than just reiterating what the code does, aiding in long-term maintainability.
