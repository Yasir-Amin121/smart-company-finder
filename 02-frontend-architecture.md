# FRONTEND ARCHITECTURE AND HTML DEVELOPMENT

## Project: Smart Company Finder

### 1. Objective

The objective of this development stage was to create a structured and accessible frontend for the Smart Company Finder application using HTML5.

The frontend provides the foundation for search functionality, filtering controls and company result presentation.

### 2. AI Assistance — Prompting Approach

The following prompt represents the frontend-development task:

**Prompt:**

"I am building a Smart Company Finder web application using HTML, CSS and JavaScript. Help me design a clean and maintainable HTML structure.

The interface should include:

1. A professional website header.
2. A search section with an input field.
3. Search support for company names, previous names and registration numbers.
4. State and company-status dropdown filters.
5. A data-loading status message.
6. A search-results section.
7. A result-count display.
8. Previous and Next pagination buttons.
9. A Clear Search button.

Use semantic HTML5 elements, meaningful IDs and a structure that can be easily connected to JavaScript and CSS. Explain the purpose of the major components."

**Documentation note:** This is a reconstructed description of the frontend task, not a verbatim export of the original conversation.

### 3. HTML Architecture

The application uses the following major HTML elements:

| Element | Purpose |
|---|---|
| `<header>` | Displays application title and introduction |
| `<main>` | Contains the primary application content |
| `<section>` | Separates search and results areas |
| `<input>` | Accepts user search queries |
| `<select>` | Provides state and status filters |
| `<button>` | Supports clearing and pagination |
| `<div>` | Holds dynamically generated company cards |
| `<script>` | Connects JavaScript functionality |

### 4. Search Interface

The search interface contains an input field with the ID:

`searchInput`

It accepts company names, previous names and company registration numbers.

A Clear Search button allows users to reset their search and filters.

### 5. Filtering Components

Two dropdown elements are used:

- `stateFilter`
- `statusFilter`

These controls allow users to narrow search results using company state and status.

Their options are populated dynamically from the CSV dataset using JavaScript.

### 6. Results Interface

The results section contains:

- A heading identifying the search-results area.
- A result-count element.
- Previous and Next pagination buttons.
- A page-information display.
- A container for dynamically generated company cards.

The results container uses the ID `results`.

### 7. JavaScript Integration

The HTML document connects the external JavaScript file using:

`<script src="script.js"></script>`

This allows JavaScript to access the HTML elements and manage application behaviour.

The stylesheet is connected through:

`<link rel="stylesheet" href="style.css">`

### 8. Maintainability Considerations

The frontend uses meaningful element IDs and separates HTML, CSS and JavaScript into individual files.

This structure makes the application easier to understand, debug and extend.

### 9. Development Outcome

The frontend provides the complete interface required for the Smart Company Finder application.

It supports the integration of CSV data, search operations, filters, pagination and responsive styling.

### 10. Conclusion

The HTML architecture establishes a modular foundation for the application and separates the presentation structure from the underlying JavaScript functionality.