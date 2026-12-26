# RELEVANCE-BASED SEARCH RANKING

## Project: Smart Company Finder

### 1. Objective

The objective of this development stage was to improve search-result ordering by introducing a relevance-scoring mechanism.

A search engine should not only identify matching records but should also prioritize the most relevant results.

### 2. AI Assistance — Prompting Approach

**Prompt:**

"I have implemented a Smart Company Finder using JavaScript with exact matching, partial matching and fuzzy matching.

I want to improve the search engine by introducing relevance-based ranking.

Help me design a scoring system that prioritizes:

1. Exact company-number matches.
2. Exact current company-name matches.
3. Exact previous company-name matches.
4. Partial company-number matches.
5. Partial current company-name matches.
6. Partial previous company-name matches.
7. Fuzzy spelling matches.

Requirements:

- Assign different relevance scores to different match types.
- Sort results from highest to lowest score.
- Preserve state and status filtering.
- Ensure pagination works with ranked results.
- Avoid displaying unrelated fuzzy matches.

Explain the scoring strategy and demonstrate how to integrate it into an existing JavaScript search function."

**Documentation note:** This is a reconstructed description of the task, not a verbatim export of the original AI conversation.

### 3. Relevance Scoring

The application assigns scores to matching records according to their match type.

The implemented scoring priorities are:

| Match Type | Score |
|---|---:|
| Exact company number | 110 |
| Exact current company name | 100 |
| Exact previous company name | 95 |
| Partial company number | 90 |
| Partial current company name | 80 |
| Partial previous company name | 75 |
| Fuzzy spelling match | 60 |
| No match | -1 |

Higher scores indicate stronger matching priority.

### 4. Match Scoring Function

A JavaScript function named `getMatchScore()` evaluates the relevance of each company record.

It normalizes the query and compares it with the available company information.

The function returns a numerical score based on the strongest matching condition.

### 5. Sorting Search Results

After calculating relevance scores, matching records are sorted in descending order.

This ensures that higher-scoring results appear before lower-scoring results.

### 6. Integration with Filtering

The ranking mechanism works together with:

- Current company-name searching.
- Previous company-name searching.
- Company-number searching.
- State filtering.
- Status filtering.

### 7. Integration with Pagination

After filtering and ranking, the application extracts the company records and passes them to the pagination system.

This ensures that ranked results remain correctly ordered across multiple pages.

### 8. Testing and Validation

The ranking functionality was tested using several search inputs.

For example, searching for `bluepeek` prioritizes Bluepeak Infra India Limited because it is a close spelling match.

### 9. Development Outcome

The relevance-ranking mechanism improves the presentation of search results by prioritizing stronger matches.

### 10. Conclusion

Relevance-based ranking makes the Smart Company Finder more useful by combining multiple matching techniques with a scoring-based sorting strategy.