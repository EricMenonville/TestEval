# Gestion Scolaire - Évaluations par Compétences

A modern, client-side web application for managing classes, students, and skill-based assessments.

## Description

This project is a single-page application (SPA) designed to help teachers and educators manage their educational activities with a focus on skill-based evaluation. It runs entirely in the browser, requiring no backend or internet connection after the initial load. All data is stored locally in the user's browser.

The application is built with vanilla JavaScript, HTML, and CSS, demonstrating a clean and organized architecture without relying on external frameworks.

## Key Features

-   **Data Management**: Full CRUD (Create, Read, Update, Delete) functionality for:
    -   **Niveaux** (School Levels, e.g., 10th Grade)
    -   **Classes** (e.g., Class A, Class B)
    -   **Élèves** (Students)
    -   **Compétences** (Skills, grouped by category)
    -   **TP** (Practical Work)
    -   **Évaluations** (Assessments)
-   **Evaluation Workflow**:
    -   Create evaluation sessions based on TPs or formal assessments.
    -   Organize students into groups for evaluation.
    -   Assess groups on multiple skills using a simple, color-coded rubric (Not Acquired, In Progress, Acquired, Expert).
-   **Data Portability**:
    -   Import and export data for all major entities (classes, students, skills, etc.) using CSV files.
    -   This allows for easy data backup, external editing, and sharing.
-   **Client-Side Storage**:
    -   All application data is stored in the browser's `localStorage`.
    -   The application is fast and works completely offline.
-   **Responsive UI**:
    -   A clean, modern, and intuitive user interface that works on desktop, tablet, and mobile devices.

## Tech Stack

-   **Frontend**:
    -   **HTML5**
    -   **CSS3** (with CSS Variables for easy theming)
    -   **Vanilla JavaScript (ES6+)**: The application logic is organized into classes (`App`, `DataManager`, `UIManager`, `Utils`) for better maintainability.
-   **Data Storage**:
    -   Browser `localStorage`

## How to Use

Since this is a purely client-side application, getting started is simple:

1.  Clone or download the repository.
2.  Open the `index.html` file in your web browser.

That's it! The application is ready to use.

## Data Management

All data you create in this application (students, classes, evaluations, etc.) is stored directly in your web browser's `localStorage`.

**Implications**:

-   **Privacy**: Your data stays on your computer. It is not sent to any external server.
-   **Persistence**: The data will be available the next time you open the application in the same browser.
-   **Browser-Specific**: The data is tied to the browser you are using. If you switch to a different browser (e.g., from Chrome to Firefox), the data will not be available.
-   **Clearing Browser Data**: If you clear your browser's cache and site data, you will lose all the application's data. It is recommended to use the export features to back up your data regularly.

## Screenshots

*(Add screenshots of the application here to showcase the UI)*

-   *Home Page*
-   *Class Management*
-   *Evaluation Grid*

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
