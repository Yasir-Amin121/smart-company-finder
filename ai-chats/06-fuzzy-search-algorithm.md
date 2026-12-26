# FUZZY SEARCH AND SPELLING-ERROR HANDLING

## Project: Smart Company Finder

### 1. Objective

The objective of this development stage was to improve the search experience by allowing users to find companies even when their search queries contain minor spelling mistakes.

Traditional exact-match searching may fail when users enter incorrect spellings or slightly different versions of company names.

To address this limitation, fuzzy matching was incorporated into the search functionality.

### 2. AI Assistance — Prompting Approach

**Prompt:**

"I am developing a Smart Company Finder using JavaScript.

The application contains approximately 600 company records. I want to improve its search functionality so users can find companies even when they make minor spelling mistakes.

Help me implement fuzzy string matching using the Levenshtein Distance algorithm.

Requirements:

1. Normalize search queries before comparison.
2. Convert text into lowercase.
3. Remove unnecessary special characters.
4. Support exact and partial matching.
5. Compare search queries with individual company-name words.
6. Allow a small spelling difference.
7. Avoid excessive unrelated search results.
8. Keep the implementation efficient and understandable.

Explain the algorithm, its logic and its integration with the existing search function."

**Documentation note:** This is a reconstructed description of the task, not a verbatim export of the original AI conversation.

### 3. Text Normalization

Before comparing text, the application normalizes search queries and company names.

The normalization process:

- Converts text to lowercase.
- Removes spaces and special characters.
- Produces a consistent representation for comparison.

This helps reduce differences caused by capitalization and punctuation.

### 4. Levenshtein Distance

Levenshtein Distance is a string-comparison algorithm that measures how many single-character operations are required to transform one string into another.

The operations include:

- Insertion.
- Deletion.
- Substitution.

For example:

Search term: `bluepeek`

Company name word: `bluepeak`

The strings differ by one character substitution, so their Levenshtein Distance is 1.

### 5. Fuzzy Matching Implementation

The application compares normalized search queries against company-name words.

A small edit-distance threshold is used to identify likely spelling variations.

The implementation also preserves exact and partial matching so that fuzzy matching does not replace normal search behaviour.

### 6. Search Fields

Fuzzy matching is applied to:

- Current company names.
- Previous company names.

Company registration numbers are searched using partial text matching.

### 7. Precision Improvement

During testing, some spelling variations returned too many unrelated companies.

The matching logic was refined to:

- Avoid fuzzy matching very short search terms.
- Allow only a small edit distance.
- Restrict fuzzy-only results to a maximum of five companies.

This helps reduce irrelevant results.

### 8. Example Test Cases

| Search Input | Expected Behaviour |
|---|---|
| bluepeak | Finds matching company names |
| bluepeek | Handles a minor spelling mistake |
| aarohan foods | Searches previous company names |
| chandik | Finds a close spelling match |

### 9. Development Outcome

The fuzzy-search functionality improves the application's ability to identify relevant company records when users enter minor spelling variations.

### 10. Conclusion

The integration of text normalization and Levenshtein Distance demonstrates the practical application of string-similarity techniques in a real-world search system.
