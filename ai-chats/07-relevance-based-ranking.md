**You:**

```text
I have completed the fuzzy search planning for my Smart Company Finder project. Now I want to understand how to rank search results based on relevance.

The application searches company records using current company names, previous company names, and company registration numbers. It also supports partial matches and fuzzy matching for minor spelling mistakes.

Please explain how to assign relevance scores to different types of matches so that the most accurate results appear first.

Cover:
1. Exact company number matches.
2. Exact current company name matches.
3. Exact previous company name matches.
4. Partial matches.
5. Fuzzy matches.
6. Sorting results by relevance score.

Explain the logic with simple examples and recommend a practical scoring approach for my Vanilla JavaScript application. Do not write the complete application code yet.
```

* * *

**ChatGPT:**

For your **Smart Company Finder project**, relevance scoring is an important part of the search functionality. It ensures that the most accurate company records appear at the top rather than displaying results in a random order.

Since your application contains approximately 600 company records and uses Vanilla JavaScript, we can implement a simple **Weighted Relevance Scoring System** without requiring any external search engine or library.

Let's understand it step by step.

# 1. What is Relevance Scoring?

Relevance scoring is a technique used to assign a numerical score to every search result based on how closely it matches the user's search query.

**Simple example:**

Suppose your dataset contains these companies:

| Company Number | Current Name | Previous Name |
|---|---|---|
| U12345JK2020PLC001 | Apple Technologies Pvt Ltd | Apple Solutions |
| U12346JK2020PLC002 | Apple Industries Ltd | Apple Manufacturing |
| U12347JK2020PLC003 | Microsoft Technologies Ltd | MS Technologies |
| U12348JK2020PLC004 | Apple Technology Services | Apple Services |

The user searches:

`Apple Technologies`

Your application finds multiple matching records.

Instead of displaying them randomly, it assigns scores:

| Company Name | Match Type | Score |
|---|---|---:|
| Apple Technologies Pvt Ltd | Strong current-name match | 95 |
| Apple Technology Services | Partial current-name match | 75 |
| Apple Industries Ltd | Partial current-name match | 60 |
| Apple Solutions | Previous-name match | 50 |

The highest-scoring result appears first.

**Remember:** Higher score = Higher relevance = Better search result.

---

# 2. Assigning Scores to Different Match Types

For your application, I recommend using the following scoring system.

These are proposed starting weights, not universal industry standards.

| Match Type | Relevance Score |
|---|---:|
| Exact company number | 100 |
| Exact current company name | 95 |
| Exact previous company name | 85 |
| Current name starts with query | 75 |
| Previous name starts with query | 65 |
| Partial current-name match | 60 |
| Partial previous-name match | 50 |
| Fuzzy current-name match | 45–70 |
| Fuzzy previous-name match | 35–50 |

Let's understand each one.

## 2.1 Exact Company Number Match — 100 Points

This should receive the highest priority.

A company registration number uniquely identifies a company within the relevant registration system.

Example:

Dataset:

```text
Company Number: U12345JK2020PLC001
Company Name: Apple Technologies Pvt Ltd
```

User searches:

```text
U12345JK2020PLC001
```

Your application checks:

```javascript
company.company_number === searchQuery
```

If the values match exactly:

```text
Relevance Score = 100
```

**Why 100 points?**

Because an exact registration number is a highly precise identifier.

Important: Normalize spaces and letter casing before comparison, but don't remove meaningful characters from registration numbers.

## 2.2 Exact Current Company Name Match — 95 Points

This happens when the user's search query exactly matches the company's current registered name.

Example:

Dataset:

```text
Current Name: Apple Technologies Pvt Ltd
```

User searches:

```text
Apple Technologies Pvt Ltd
```

Your application checks:

```javascript
company.name.toLowerCase() === searchQuery.toLowerCase()
```

If matched:

```text
Relevance Score = 95
```

Why 95 instead of 100?

Because an exact registration number is generally more precise than a company name.

## 2.3 Exact Previous Company Name Match — 85 Points

Companies sometimes change their registered names.

Your dataset contains an `old_name` column, so users should also be able to find companies using their previous names.

Example:

```text
Current Name: Apple Technologies Pvt Ltd

Previous Name: Apple Solutions Pvt Ltd
```

User searches:

```text
Apple Solutions Pvt Ltd
```

Your application checks:

```javascript
company.old_name.toLowerCase() === searchQuery.toLowerCase()
```

If matched:

```text
Relevance Score = 85
```

The result should display the current company name while also showing the previous name.

This helps users understand why the company appeared in their search.

---

# 3. Partial Matching Scores

Partial matching means that the user's query matches only a portion of the company name.

For example:

Company name:

```text
Apple Technologies Pvt Ltd
```

User searches:

```text
Apple
```

The query is not an exact match, but it is part of the company name.

We can divide partial matching into two categories.

### A. Starts-with matching

Example:

```text
Search: Apple

Company: Apple Technologies Pvt Ltd
```

The company name starts with the search query.

Suggested score:

**75 points**

JavaScript logic:

```javascript
company.name.toLowerCase().startsWith(searchQuery)
```

### B. Contains matching

Example:

```text
Search: Technologies

Company: Apple Technologies Pvt Ltd
```

The search query appears somewhere inside the company name.

Suggested score:

**60 points**

JavaScript logic:

```javascript
company.name.toLowerCase().includes(searchQuery)
```

### Difference

| Search Query | Company Name | Match Type | Score |
|---|---|---|---:|
| Apple | Apple Technologies Ltd | Starts with | 75 |
| Technologies | Apple Technologies Ltd | Contains | 60 |
| Pvt Ltd | Apple Technologies Pvt Ltd | Contains | 60 |

**Why are starts-with matches stronger?**

Because users generally expect companies beginning with their search term to appear before companies that merely contain it.

You can apply similar logic to previous company names, using slightly lower scores.

---

# 4. Fuzzy Matching Scores

Fuzzy matching helps users find companies even when they make minor spelling mistakes.

For example:

Actual company name:

```text
Microsoft Technologies Ltd
```

User searches:

```text
Microsft Technologies Ltd
```

The user accidentally misses one letter.

Normal exact matching will fail.

Fuzzy matching calculates how similar the two strings are.

One suitable algorithm is **Levenshtein Distance**.

### What is Levenshtein Distance?

It calculates the minimum number of single-character operations required to transform one string into another.

The operations are:

1. Insertion – Adding a character.
2. Deletion – Removing a character.
3. Substitution – Replacing a character.

Example:

```text
MICROSOFT
MICROSFT
```

The strings differ by one character.

Therefore, their Levenshtein distance is 1.

### Calculate similarity percentage

You can convert the distance into a similarity percentage.

Formula:

\[
Similarity = \left(1-\frac{Distance}{MaximumLength}\right)\times100
\]

Example:

```text
Actual Name: MICROSOFT
Search Query: MICROSFT

Distance = 1
Maximum Length = 9
```

\[
Similarity = (1-\frac{1}{9})\times100
\]

\[
Similarity = 88.89\%
\]

This indicates a strong similarity.

### Recommended fuzzy scoring

You can use similarity percentage to determine the relevance score.

| Similarity | Suggested Relevance Score |
|---|---:|
| 95–100% | 70 |
| 90–94% | 65 |
| 80–89% | 55 |
| 70–79% | 45 |
| Below 70% | Ignore |

These scores apply to fuzzy matches, not exact matches.

**Important:** Avoid applying fuzzy matching to company registration numbers. Registration numbers should use exact or carefully controlled partial matching because similar-looking identifiers can belong to different companies.

---

# 5. Sorting Results by Relevance Score

After assigning scores to matching companies, your application needs to sort the results.

JavaScript provides a built-in `.sort()` method.

Imagine your application produces these results:

| Company Name | Match Type | Score |
|---|---|---:|
| Apple Industries Ltd | Partial match | 60 |
| Apple Technologies Pvt Ltd | Exact match | 95 |
| Apple Technology Services | Starts-with match | 75 |
| Apple Solutions Pvt Ltd | Previous-name match | 85 |

Before sorting, the results are unordered.

After sorting:

| Position | Company Name | Score |
|---|---|---:|
| 1 | Apple Technologies Pvt Ltd | 95 |
| 2 | Apple Solutions Pvt Ltd | 85 |
| 3 | Apple Technology Services | 75 |
| 4 | Apple Industries Ltd | 60 |

### JavaScript sorting logic

```javascript
results.sort((a, b) => {
    return b.score - a.score;
});
```

Understanding this:

- `a.score` represents the first company's score.
- `b.score` represents the second company's score.
- `b.score - a.score` sorts from highest to lowest.

Therefore, the most relevant company appears first.

---

# 6. Complete Relevance Scoring Workflow

Now let's understand how all these components work together.

Your Smart Company Finder should follow this workflow:

```text
        USER ENTERS SEARCH QUERY
                  |
                  |
          NORMALIZE QUERY
                  |
                  |
        SEARCH COMPANY DATASET
                  |
                  |
       CHECK MATCHING CONDITIONS
                  |
          +-------+-------+
          |       |       |
          v       v       v
       Exact   Partial   Fuzzy
       Match   Match    Match
          |       |       |
          v       v       v
       Assign  Assign   Calculate
       Score   Score    Similarity
          |       |       |
          +-------+-------+
                  |
                  |
          COLLECT RESULTS
                  |
                  |
          SORT BY SCORE
          (Highest First)
                  |
                  |
          APPLY FILTERS
                  |
                  |
             PAGINATION
                  |
                  |
          DISPLAY RESULTS
```

### Example of the complete process

Suppose the user searches:

`Apple Technologies`

Your application finds the following companies:

| Company | Match Type | Score |
|---|---|---:|
| Apple Technologies Pvt Ltd | Exact current name | 95 |
| Apple Solutions | Exact previous name | 85 |
| Apple Technology Services | Starts-with match | 75 |
| Apple Industries Ltd | Partial match | 60 |
| Apples Technologies Ltd | Fuzzy match | 55 |

The application then:

1. Collects all matching companies.
2. Assigns relevance scores.
3. Sorts companies by descending score.
4. Applies state and status filters.
5. Displays the results using pagination.

---

# 7. Recommended JavaScript Project Structure

For your existing Vanilla JavaScript project, I recommend separating relevance scoring from other functionality.

```text
Smart-Company-Finder/
│
├── index.html
│
├── css/
│   └── style.css
│
├── js/
│   ├── app.js
│   ├── csvLoader.js
│   ├── search.js
│   ├── fuzzySearch.js
│   ├── relevance.js
│   ├── filters.js
│   └── pagination.js
│
└── data/
    └── companies.csv
```

Responsibilities:

| File | Responsibility |
|---|---|
| app.js | Controls the application |
| csvLoader.js | Loads CSV dataset |
| search.js | Performs company searching |
| fuzzySearch.js | Handles spelling mistakes |
| relevance.js | Calculates relevance scores and ranks results |
| filters.js | Filters companies by state and status |
| pagination.js | Divides results into pages |

The most important file for this topic is:

**`relevance.js`**

It should contain your scoring rules and sorting functionality.

---

# 8. My Recommended Approach for Your Project

For approximately 600 company records, I recommend starting with a rule-based weighted scoring system.

Use these priorities:

| Priority | Matching Condition | Score |
|---|---|---:|
| 1 | Exact company number | 100 |
| 2 | Exact current company name | 95 |
| 3 | Exact previous company name | 85 |
| 4 | Current name starts with query | 75 |
| 5 | Previous name starts with query | 65 |
| 6 | Partial current-name match | 60 |
| 7 | Partial previous-name match | 50 |
| 8 | Fuzzy current-name match | 45–70 |
| 9 | Fuzzy previous-name match | 35–50 |

A few important implementation recommendations:

**1. Use the highest applicable score.**

If a company matches multiple conditions, don't blindly add all scores together. Use the strongest match as its primary score, optionally adding a small controlled bonus for additional matching fields.

**2. Normalize search queries.**

Convert text to lowercase and remove unnecessary leading/trailing spaces before comparing names.

**3. Give exact matches priority.**

Never allow a fuzzy match to outrank an exact company number or exact name match.

**4. Apply pagination after sorting.**

Otherwise, a highly relevant result might appear on a later page instead of the first page.

**5. Keep filters separate from scoring.**

State and company status filters should narrow the result list without unnecessarily changing the relevance score.

---

## 9. How to Explain This in Your Project Viva

Your examiner might ask:

**Q1. What is relevance scoring?**

Relevance scoring is a technique that assigns numerical values to search results according to how closely they match the user's query. Higher-scoring results appear first.

**Q2. Why do you give company numbers 100 points?**

Because an exact company registration number provides a highly precise identification of a company.

**Q3. Why do you need fuzzy matching?**

Fuzzy matching helps users find companies even when they make minor spelling mistakes.

**Q4. Which algorithm can calculate text similarity?**

Levenshtein Distance calculates the minimum number of character insertions, deletions, and substitutions needed to transform one string into another.

**Q5. How do you sort search results?**

I use JavaScript's built-in `.sort()` method to arrange the results in descending order based on their relevance scores.

**Q6. Do you need machine learning for relevance scoring?**

No. My application uses a rule-based weighted scoring approach, which is sufficient for a dataset of approximately 600 company records.

---

### Final Recommendation

For your Smart Company Finder, use:

- **Exact matching** for company numbers and names.
- **Partial matching** for incomplete search queries.
- **Levenshtein Distance** for spelling mistakes.
- **Weighted scoring** to calculate relevance.
- **Descending sorting** to display the best matches first.

This approach is simple, understandable, efficient for your dataset size, and easy to explain during your project demonstration or viva.

**Your next development step:** Implement the `relevance.js` module, connect it with your existing `search.js` and `fuzzySearch.js` modules, and test it using different search queries.