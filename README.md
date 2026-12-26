# Smart Company Finder

A responsive web-based company search application that helps users find registered companies using company names, previous names and company registration numbers.

## Project Overview

Smart Company Finder is a client-side web application developed using HTML5, CSS3 and vanilla JavaScript.

It processes a CSV dataset containing 600 company records and provides intelligent search, filtering and pagination functionality.

The application aims to make company information easier to search, identify and explore.

## Key Features

- **Smart Search:** Search using current company names.
- **Previous Name Search:** Find companies using their former names.
- **Company Number Search:** Search using company registration numbers.
- **Fuzzy Matching:** Handle minor spelling mistakes.
- **Relevance Ranking:** Prioritize stronger search matches.
- **State Filtering:** Filter companies by registered state.
- **Status Filtering:** Filter companies by recorded status.
- **Pagination:** Display 10 company records per page.
- **Clear Search:** Reset search queries and filters.
- **Company Details:** Display relevant company information.
- **Responsive Design:** Support desktop and mobile screen sizes.
- **No-Results Guidance:** Display helpful messages when no matching records are found.

## Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling and responsive design |
| JavaScript | Search logic and functionality |
| CSV | Company dataset |

## Dataset Information

The application uses a CSV dataset containing 600 company records.

The dataset includes:

- Company Number
- Company Name
- Previous Company Name
- State
- Incorporation Date
- Company Status
- Paid-up Capital (INR)

## Project Structure

```text
Company_search_engine/
│
├── index.html
├── style.css
├── script.js
├── companies.csv
├── README.md
│
└── ai-chats/
    ├── 01-project-planning.md
    ├── 02-frontend-architecture.md
    ├── 03-ui-ux-responsive-design.md
    ├── 04-csv-integration-data-processing.md
    ├── 05-fuzzy-search-algorithm.md
    ├── 06-relevance-based-ranking.md
    ├── 07-filters-pagination-ux.md
    └── 08-testing-debugging-optimization.md
```

## How to Run the Project

1. Download or clone the repository.
2. Open the project folder in Visual Studio Code.
3. Ensure all project files, including `companies.csv`, are present.
4. Open `index.html` using the VS Code Live Server extension.
5. Wait for the company dataset to load.
6. Start searching for companies.

**Note:** Running through a local development server is recommended because the application loads its CSV dataset using the Fetch API.

## Search Examples

The following inputs can be used to test the application:

| Search Input | Purpose |
|---|---|
| bluepeak | Current company-name search |
| bluepeek | Fuzzy spelling match |
| aarohan foods | Previous company-name search |
| U86370TN2015 | Partial company-number search |

Results depend on the records available in the supplied dataset.

## Testing

The application was tested for:

- CSV data loading.
- Current and previous company-name searches.
- Company-number searches.
- Fuzzy matching.
- Relevance-based ranking.
- State and status filtering.
- Combined filter conditions.
- Pagination.
- Clear Search functionality.
- No-results handling.
- Mobile responsiveness.

## AI-Assisted Development

AI tools were used as development support for:

- Requirement analysis.
- Application planning.
- Frontend development.
- Search algorithm implementation.
- Debugging and troubleshooting.
- Testing and improvement.

The `ai-chats` directory contains organized AI-assisted development documentation. Actual AI conversation exports and share links should be provided separately as required by the assignment.

## Future Improvements

Potential future enhancements include:

- Backend integration.
- Database-based company storage.
- Advanced search optimization.
- Additional sorting options.
- Improved search analytics.

## Conclusion

Smart Company Finder demonstrates the practical use of frontend web technologies, CSV data processing, fuzzy string matching and relevance-based ranking to build an interactive company search application.