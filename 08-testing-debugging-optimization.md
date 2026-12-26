# TESTING, DEBUGGING AND OPTIMIZATION

## Project: Smart Company Finder

### 1. Objective

The objective of this stage was to validate the application's functionality, identify implementation errors and improve its reliability across desktop and mobile devices.

### 2. AI Assistance — Prompting Approach

**Prompt:**

"I have developed a Smart Company Finder application using HTML, CSS and vanilla JavaScript.

The application includes:

- CSV data loading.
- Company-name searching.
- Previous-name searching.
- Company-number searching.
- Fuzzy matching.
- Relevance-based ranking.
- State and status filters.
- Pagination.
- Clear Search functionality.

Help me prepare a systematic testing and debugging process.

Please cover:

1. JavaScript syntax validation.
2. CSV-loading verification.
3. Search functionality testing.
4. Fuzzy matching validation.
5. Relevance-ranking verification.
6. Combined filter testing.
7. Pagination boundary testing.
8. Clear Search validation.
9. No-results handling.
10. Responsive design testing.
11. Browser console error checking.

Provide a practical testing checklist and explain how to identify and resolve common implementation problems."

**Documentation note:** This is a reconstructed description of the testing task, not a verbatim export of the original AI conversation.

### 3. Debugging Approach

Development errors were investigated using:

- Visual Studio Code.
- Browser Developer Tools.
- JavaScript console.
- HTML and CSS inspection.
- Repeated functional testing.

Functions were checked individually when implementation issues occurred.

### 4. CSV Loading Validation

The application was checked to verify that the CSV dataset loaded successfully.

The displayed loading message confirmed that 600 company records were available.

### 5. Functional Testing

The following features were tested:

| Feature | Test |
|---|---|
| Company-name search | Search using a company name |
| Previous-name search | Search using an old company name |
| Company-number search | Enter a partial registration number |
| Fuzzy matching | Enter a minor spelling variation |
| Ranking | Check the most relevant result appears first |
| State filter | Select a particular state |
| Status filter | Select a company status |
| Combined filters | Apply both filters |
| Pagination | Navigate between pages |
| Clear Search | Reset all search conditions |
| No-results handling | Enter a query with no matches |

### 6. Search Accuracy Improvements

During testing, some spelling variations produced too many results.

The fuzzy-matching threshold was refined, and fuzzy-only results were limited to five records.

This improved the precision of spelling-based searches.

### 7. Pagination Validation

Pagination was checked to ensure that:

- Ten companies appear per page.
- Previous and Next navigation works.
- Buttons are disabled at page boundaries.
- New searches reset the current page.
- Pagination is hidden when no results are found.

### 8. Responsive Design Testing

The application was tested using Chrome Developer Tools in a mobile viewport of approximately 400 pixels.

The header, search input, filters, buttons and company cards were visually inspected.

### 9. Error Handling

The application includes error handling for CSV-loading failures and displays a suitable status message.

JavaScript errors were investigated through the browser console during development.

### 10. Final Development Outcome

The application successfully loads the 600-record dataset and provides the implemented search, ranking, filtering and pagination functionality.

Desktop and mobile layouts were also checked.

### 11. Conclusion

Testing and debugging helped improve the reliability and usability of the Smart Company Finder.

The iterative development process demonstrates the importance of validating individual features and resolving implementation issues before deployment.