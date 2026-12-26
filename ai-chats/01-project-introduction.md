**You:**

Initial Project Introduction

* * *

**ChatGPT:**

## Initial Project Introduction – Company Finder

# Project Title: Company Finder

I am developing a project called **Company Finder**, a web-based application designed to help users search for and find registered companies easily.

The main purpose of this project is to make company information searching faster, simpler, and more user-friendly. Users will be able to search for companies using their current company name, previous company name, or company registration number.

The application will also include features such as fuzzy matching to handle minor spelling mistakes, filtering companies by state and company status, and displaying relevant company information in search results.

If a user enters an incorrect or incomplete search query, the system will try to identify relevant matches and provide helpful suggestions. If no matching company is found, it will display an appropriate message.

My goal is to build a simple, efficient, and user-friendly Company Finder application while understanding each development stage, from requirement analysis and system design to implementation and testing.

**This will be your project's starting introduction.** The next stage is requirement analysis, followed by system design, development, and testing.

* * *

**You:**

I have completed the initial requirement analysis for my Company Finder (Smart Company Search Engine) project.

I now want to plan the frontend architecture and user interface before implementing the application.

My technology stack is limited to:

- HTML5
- CSS3
- Vanilla JavaScript

Please help me design a clean, professional, and responsive interface for this project.

Explain the following:

1. How should I structure the HTML page?
2. What sections and components should the interface contain?
3. How should the search bar and search button work?
4. How should company information be displayed in result cards?
5. How should state and company status filters be arranged?
6. How should pagination and the Clear Search button be designed?
7. How can I make the interface responsive for mobile, tablet, and desktop screens?
8. What folder structure should I follow for the project?

Recommend a practical frontend architecture suitable for a beginner. Explain the purpose of each component and how HTML, CSS, and JavaScript will work together.

Do not introduce React, Bootstrap, or any other framework. Do not write the complete code yet.

* * *

**ChatGPT:**

# Frontend Architecture & UI Planning

## Project: Company Finder (Smart Company Search Engine)

For your Company Finder project, I recommend building a **clean, modern, responsive search dashboard** using only HTML5, CSS3, and Vanilla JavaScript.

Since you are a beginner and your technology stack is fixed, we will use a simple component-based structure without React or other frameworks.

The goal is to make the application look like a professional company-search platform.

# 1. Overall UI Layout

The application should have six main sections.

**Company Finder** · (Smart Search)

Discover registered companies with ease

**Search Companies**

Enter company name or registration number...

Search Companies · Clear

---

**Filters**

State

All States⌄

Company Status

All Status⌄

---

**Search Results** · (24 Companies)

**ABC Technologies Pvt. Ltd.**

Registration No: U72900JK2020PTC012345 · (Active)

---

State: Jammu & Kashmir · Company Type: Private

Previous Name: ABC Solutions Pvt. Ltd.

View Details →

(1) · 2 · 3

Illustrative interface concept — sample company data only.

# 2. HTML Page Structure

Your HTML page should follow a logical hierarchy.

I recommend this structure:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport"
          content="width=device-width, initial-scale=1.0">

    <title>Company Finder</title>
    <link rel="stylesheet" href="css/style.css">
</head>

<body>

    <!-- Header -->
    <header>
        Company Finder
    </header>

    <!-- Main Content -->
    <main>

        <!-- Introduction -->
        <section id="hero">
        </section>

        <!-- Search Section -->
        <section id="search-section">
        </section>

        <!-- Filters -->
        <section id="filters">
        </section>

        <!-- Results -->
        <section id="results">
        </section>

        <!-- Pagination -->
        <section id="pagination">
        </section>

    </main>

    <!-- Footer -->
    <footer>
    </footer>

    <script src="js/script.js"></script>

</body>
</html>
```

**Why use this structure?**

HTML5 semantic elements make your application organized and easier to maintain.

For example:

- `header`: Website heading and navigation.
- `main`: Main application content.
- `section`: Separates different features.
- `footer`: Copyright and additional information.
- `script`: Connects JavaScript functionality.

# 3. Interface Components

Here are the components I recommend.

![How to navigate Firmable](https://images.openai.com/static-rsc-4/BIrQnUkDagpXTjwGZNevLnIRnK4wLJLG9G__lKXv3hGlFDqOQtcet0VPqueA3yW6u9j5ukhKLKGCtBzqtmGl2OZQg4hk8zNbzT15MLm0NskLsJupcmY2rbUAMUUYawGfegA3LecmI6fMlgL4ZNCNLkLeq3EWP1vc9BpeHiRFYAQ?purpose=inline) · **A. Header**

Contains:

- Company Finder logo.
- Application name.
- Navigation links (Home, About).

Purpose: Gives the application a professional identity.

---

![Job Search Landing Page Header - UI Dux](https://images.openai.com/static-rsc-4/cpsbLxC8grk9cjjUouxNOPNLtmC8_tEH8s1AbE51cfyP6RLPwySadMLzr221R3hgEkkUfjtqRLlNB9nyayWZTX67-5RYJdAoxyIbpQwPM4CXq-UDzU7v-V-wwQTtAia7WxSR-wBLd6J6wXBg8ExYIsR4yhQ6K6ujRRHhBqxgErs?purpose=inline) · **B. Search Section**

Contains:

- Search input.
- Search button.
- Clear Search button.
- Short instructions.

Purpose: Allows users to search for companies.

---

![Product News and Updates – Iterate](https://images.openai.com/static-rsc-4/Hcvp4YLNcaRMlbmI9fq1XXVDcIwxM4owPAZypdAJxz-61hTrcVus9bYCH9kNwlOLSsQHyRDlKj9JlbGgqtXsjDCtPcE7EWzaJgcQVZRWXxb9HEEvEF7uULwWemm52zukt5vPv2cFPm27ZOYIOZI8ELtmTTdL3DR0f3M4iDfGER4?purpose=inline) · **C. Filter Section**

Contains:

- State dropdown.
- Company status dropdown.

Purpose: Helps users narrow down results.

---

![VentroX](https://images.openai.com/static-rsc-4/B_XCP25JUp1CXb8y-2kpvqeN0qumFt8DiatgarVgWLqcmBnh2yHh7-EMLnk-35DixOwytfMuuZOCWMi0bnsym1H8tH7x8urEN32KDk-ZEud4R4nsduJF-mGN7gUaYlJIz9HPoAcVygTJW3Q5oVx_pVBsme9MzsxG09MybYX6Ysw?purpose=inline) · **D. Results Section**

Contains:

- Company name.
- Registration number.
- Previous company name.
- State.
- Company status.
- View Details option.

Purpose: Displays matching companies.

---

![Pagination Components UI by Laksa Ersa on Dribbble](https://images.openai.com/static-rsc-4/FX7TpKvt3vZM3EuUpZeCczAlJrTBMTIUIQpaMXH7KdinVqfwTQirgRqsTcs3YSHhUOWb4QPXIg8TCxNQTeMWVWe39d66DZS9TuttL1gY61n4zr0GZJHkFO7QY70jO7P4gAyVJvnziaA3aCeoUdFCflQFnkhXY_7iQZ2zqrpYKoc?purpose=inline) · **E. Pagination**

Contains:

- Previous button.
- Page numbers.
- Next button.

Purpose: Divides large search results into manageable pages.

# 4. Search Bar and Search Button Functionality

The search bar is the most important part of your application.

It should support three types of searches:

| Search type | Example |
| --- | --- |
| Current company name | ABC Technologies |
| Previous company name | ABC Solutions |
| Registration number | U72900JK2020PTC012345 |

**How should it work?**

1. User enters a company name or registration number.
2. User clicks Search.
3. JavaScript reads the input value.
4. JavaScript searches the available company dataset.
5. Matching records are displayed.
6. If no company matches, an appropriate message appears.

For example:

**Try the search interaction concept**

Search · Clear

### Important: Fuzzy Matching

You also want to support minor spelling mistakes.

Example:

- Actual name: Reliance Industries
- User searches: Reliens Industries

Your JavaScript search logic should use fuzzy matching to identify close matches.

We can implement this later using a custom Vanilla JavaScript algorithm, without external libraries.

# 5. Company Information Result Cards

Each company should appear inside a separate card.

Recommended card structure:

**ABC Technologies Private Limited**

Company Registration Number

U72900JK2020PTC012345 · (Active)

---

State

**Jammu & Kashmir**

Company Type

**Private Limited**

Previous Name

**ABC Solutions**

Registration Year

**2020**

---

View Details →

### Recommended company fields

| Field | Purpose |
| --- | --- |
| Company Name | Current registered name |
| Previous Name | Historical company name |
| Registration Number | Unique company identification |
| State | Registered state |
| Company Status | Active, inactive, etc. |
| Company Type | Private, public, etc. |
| Registration Date | Incorporation date |

Only display information actually available in your dataset. Do not create fictional company details in the real application.

# 6. State and Company Status Filters

Place both filters directly below the search bar.

**State filter**

Use an HTML `select` element.

Example options:

- All States
- Jammu & Kashmir
- Delhi
- Maharashtra
- Karnataka
- Punjab

**Company status filter**

Suggested options:

- All Status
- Active
- Inactive
- Under Process (only if supported by your dataset)

When a user selects a filter, JavaScript should update the results.

For example:

If the user selects:

- State: Jammu & Kashmir
- Status: Active

The application should display only active companies registered in Jammu & Kashmir.

# 7. Pagination and Clear Search

### Pagination

Suppose your dataset contains 100 companies.

Instead of displaying all 100 companies together, show 10 companies per page.

**Showing 1–10 of 100 companies**

Previous · (1) · 2 · 3 · ... · 10 · Next

JavaScript will calculate which records belong on each page.

### Clear Search

The Clear Search button should:

1. Empty the search input.
2. Reset state filter.
3. Reset company status filter.
4. Reset pagination to page 1.
5. Clear previous results or restore the default results view.

This gives users a fresh search experience.

# 8. Responsive Design

Your application must work on three screen sizes.

![Constructable - Preconstruction](https://images.openai.com/static-rsc-4/JKi8JcWyW7ajSf0BvbdBZ4Vj6Rac-IBoGn0lvX_qHUlsyXaI0Q83HQZ7O1s-1XTH8-ljPtGwCbiwJpUmFoL7W0jN9rzK-ZUvee8r7XvHL-9Alnna5nSGPHoovTsKHqBVtPXRq29mW-OjDooSizZZvrOyOg4ewLjWVt1IXiLJDOI?purpose=inline)

**Desktop**

Full-width search, side-by-side filters and cards.

![Quiver Recruit dashboard by Maria M on Dribbble](https://images.openai.com/static-rsc-4/XmXrFsayOpIX94FIPfYuoPsD19XVMq7NwtkcDFIL2GQmZYx1lugMb5FKr3qV9-QcgZssFh7BIufBAEKNrCqNRjkfbiGWeBgsK1ZgETnZIfBv3F43wKrY2ADm4tTHJ4_JdncJyfTUrAsP7D6odHq_MTdsID2IMoZApEvzokrqbXU?purpose=inline)

**Tablet**

Compact layout with adaptable columns.

![Custom interactive maps for your business - Mapplic](https://images.openai.com/static-rsc-4/LOPeCVKORoMpBdjLBzOJvxVe2PlcobO8R9SONTp2cq5kTQBE-qtuI_5KMS1MPV8WDkKl_OV-kSnWIOI8rCh3bIb9PCoMoDu6D2cfFsXgLy9raRHUteJlYdykbH4pv5L9tYfkaj6PZNJcJhEFaQjfbkQNhYTC9N9T1rLdyMZOrOc?purpose=inline)

**Mobile**

Single-column layout and stacked controls.

Use CSS media queries.

Recommended breakpoints:

| Screen | Width | Layout |
| --- | --- | --- |
| Mobile | Up to 600px | Single column |
| Tablet | 601–900px | Compact layout |
| Desktop | Above 900px | Wider dashboard |

Example CSS concept:

```css
/* Mobile */
@media (max-width: 600px) {
    .filters {
        grid-template-columns: 1fr;
    }
}

/* Tablet */
@media (min-width: 601px) {
    .filters {
        grid-template-columns: repeat(2, 1fr);
    }
}

/* Desktop */
@media (min-width: 901px) {
    .container {
        max-width: 1200px;
        margin: auto;
    }
}
```

Also use:

- CSS Grid for layouts.
- Flexbox for alignment.
- Relative widths instead of fixed widths.
- Adequate spacing and readable font sizes.
- Touch-friendly buttons.

# 9. Recommended Folder Structure

I recommend keeping the project simple and organized.

**Company-Finder/**

index.html · (HTML)

css/

style.css

responsive.css

js/

script.js

search.js

filters.js

pagination.js

data/

companies.json

assets/

images/

icons/

### Purpose of each file

| File | Responsibility |
| --- | --- |
| index.html | Main page structure |
| style.css | Main visual styling |
| responsive.css | Mobile and tablet layouts |
| script.js | Application initialization |
| search.js | Search and fuzzy matching |
| filters.js | State and status filtering |
| pagination.js | Page navigation |
| companies.json | Company dataset |
| assets/ | Images and icons |

This is a beginner-friendly modular architecture. Each JavaScript file handles one responsibility.

# 10. How HTML, CSS and JavaScript Work Together

This is the most important concept to understand before development.

**HTML5**

Structure

Creates search bars, buttons, filters and result cards.

↓

**CSS3**

Design

Controls colors, fonts, spacing, card layouts and responsiveness.

↓

**JavaScript**

Functionality

Handles searching, fuzzy matching, filtering, pagination and user interactions.

↓

**Final Company Finder Application**

All three technologies work together to create the finished interface.

Think of it this way:

- HTML = Skeleton of the application.
- CSS = Appearance of the application.
- JavaScript = Brain of the application.

# 11. Recommended Development Sequence

Do not start writing everything together. Build the application step by step.

1. **Step 1 – Create the project folders**
  Create the HTML, CSS, JavaScript and data folders.
2. **Step 2 – Build the HTML structure**
  Create the header, search section, filters, results and footer.
3. **Step 3 – Design using CSS**
  Add colors, typography, spacing, cards, buttons and responsive layouts.
4. **Step 4 – Add company dataset**
  Create a JSON file containing sample company records.
5. **Step 5 – Implement search functionality**
  Search by current name, previous name and registration number.
6. **Step 6 – Implement fuzzy matching**
  Handle minor spelling mistakes.
7. **Step 7 – Implement filters and pagination**
  Add state, status and page navigation functionality.
8. **Step 8 – Testing**
  Test different searches, empty results, filters and mobile responsiveness.

---

# 12. Final Architecture Recommendation

For your first version, I recommend:

| Area | Technology |
| --- | --- |
| Page structure | HTML5 |
| Styling | CSS3 |
| Layout | CSS Grid + Flexbox |
| Search logic | Vanilla JavaScript |
| Fuzzy matching | Custom JavaScript algorithm |
| Dataset | JSON |
| Pagination | JavaScript |
| Responsive design | CSS Media Queries |

**One important recommendation:** Keep the frontend separate from the company dataset and search logic. This will make it much easier to connect a backend or real company database in a future version.

## What comes next?

Your frontend architecture is now planned. The next practical step is to build the actual HTML page structure, without adding JavaScript functionality yet.

This way, you will understand every section before moving to styling and functionality.

* * *

**You:**

I am building a Company Finder (Smart Company Search Engine) using HTML, CSS, and Vanilla JavaScript. The application uses a CSV dataset containing approximately 600 company records.

The search feature must allow users to find companies by:

- Current company name
- Previous company name
- Company registration number

I also want the application to handle minor spelling mistakes and display the most relevant results first.

Please explain the following:

1. What fuzzy searching is and why it is useful in my project.
2. How the Levenshtein distance algorithm works.
3. How to implement basic fuzzy matching using Vanilla JavaScript.
4. How to search across current names, previous names, and company numbers.
5. How to rank results based on relevance.
6. How to avoid unrelated results and unnecessary fuzzy matches.
7. How to combine search with state and company status filters.
8. How to test exact matches, partial matches, spelling mistakes, and unsuccessful searches.

Use practical examples related to company names. Explain the logic step by step and include understandable JavaScript examples.

Keep the solution suitable for a beginner and do not use external libraries or frameworks.

* * *

**ChatGPT:**

# Smart Company Search Engine – Fuzzy Search Implementation

For your **Company Finder project**, we will build a search system that can find companies even when users enter small spelling mistakes, incomplete names, or company registration numbers.

Your technology stack will remain:

- HTML5 – Search interface.
- CSS3 – Styling and responsive design.
- Vanilla JavaScript – Search algorithm, ranking and filtering.
- CSV – Approximately 600 company records.

I recommend using **Levenshtein Distance + Exact Matching + Partial Matching + Relevance Ranking**.

This combination is practical for a beginner and works well for a dataset of approximately 600 records.

# 1. What is Fuzzy Searching?

Fuzzy searching means finding similar words or names instead of requiring an exact match.

Consider a company in your dataset:

**Reliance Industries Limited**

A user might search for:

| User searches | Expected result |
| --- | --- |
| Reliance Industries | Reliance Industries Limited |
| Reliens Industries | Reliance Industries Limited |
| Reliance Indust | Reliance Industries Limited |
| Reliance | Reliance Industries Limited |
| Reliance Industries Limited | Exact match |

A normal search might fail when the spelling is incorrect.

Fuzzy search tries to identify the closest matching company name.

### Why is it useful in Company Finder?

Imagine a user wants to find a registered company but accidentally types:

`Tata Consltancy Services`

The actual company name is:

`Tata Consultancy Services`

Fuzzy matching can recognize that these two names are very similar.

**Important:** Fuzzy search does not mean displaying every similar company. We will use relevance ranking and matching thresholds to prevent unrelated results.

# 2. Understanding Levenshtein Distance

Levenshtein Distance is an algorithm that calculates how many single-character changes are required to convert one word into another.

It considers three operations:

1. Insertion – Adding a character.
2. Deletion – Removing a character.
3. Substitution – Replacing one character with another.

Let's understand with examples.

### Example A: Substitution

`CAT` → `BAT`

Only one character changes.

Distance = 1

### Example B: Insertion

`TATA` → `TATAS`

One character is added.

Distance = 1

### Example C: Deletion

`GOOGLE` → `GOOGE`

One character is removed.

Distance = 1

### Visual understanding

**Example: RELIENS → RELIANCE**

User input

**R E L I E N S**

Actual company spelling

**R E L I A N C E**

---

**Minimum edits** · (2 operations)

Replace E with A, then insert E at the end.

The smaller the distance, the more similar the two words are.

| Distance | Meaning |
| --- | --- |
| 0 | Exact match |
| 1 | Very close |
| 2 | Close |
| 3 | Somewhat different |
| 4+ | Usually too different for short names |

These are illustrative values, not universal thresholds.

## How does the algorithm calculate distance?

It uses a matrix.

For example, comparing `CAT` with `CUT`:

- Start with the first word along one side.
- Start with the second word along the other side.
- Fill the matrix using insertion, deletion and substitution costs.
- The bottom-right cell contains the final distance.

The formula is:

$$
D(i,j)=\min
\begin{cases}
D(i-1,j)+1\\
D(i,j-1)+1\\
D(i-1,j-1)+cost
\end{cases}
$$

Where:

- $$
  D(i-1,j)+1
  $$
   = deletion.
- $$
  D(i,j-1)+1
  $$
   = insertion.
- $$
  D(i-1,j-1)+cost
  $$
   = substitution.
- Cost = 0 if characters match, otherwise 1.

# 3. Implementing Levenshtein Distance in Vanilla JavaScript

Now let's convert the concept into actual JavaScript.

We will create a function called `levenshteinDistance()`.

Its job is to:

- Accept two strings.
- Compare their characters.
- Calculate the minimum number of edits.
- Return a numerical distance.

### JavaScript implementation

```javascript
function levenshteinDistance(str1, str2) {

    let matrix = [];

    // Create the matrix
    for (let i = 0; i <= str1.length; i++) {
        matrix[i] = [i];
    }

    for (let j = 0; j <= str2.length; j++) {
        matrix[0][j] = j;
    }

    // Calculate distance
    for (let i = 1; i <= str1.length; i++) {

        for (let j = 1; j <= str2.length; j++) {

            let cost =
                str1[i - 1] === str2[j - 1] ? 0 : 1;

            matrix[i][j] = Math.min(

                matrix[i - 1][j] + 1,

                matrix[i][j - 1] + 1,

                matrix[i - 1][j - 1] + cost

            );
        }
    }

    return matrix[str1.length][str2.length];
}
```

### Understanding the code step by step

**Step 1: Create a matrix**

```javascript
let matrix = [];
```

We create an empty array to store the distance calculations.

**Step 2: Initialize the first column**

```javascript
for (let i = 0; i <= str1.length; i++) {
    matrix[i] = [i];
}
```

This represents the number of deletions needed to turn the first string into an empty string.

**Step 3: Initialize the first row**

```javascript
for (let j = 0; j <= str2.length; j++) {
    matrix[0][j] = j;
}
```

This represents the number of insertions needed.

**Step 4: Compare characters**

```javascript
let cost =
    str1[i - 1] === str2[j - 1] ? 0 : 1;
```

If characters are the same, cost is 0.

If characters are different, cost is 1.

**Step 5: Calculate minimum distance**

```javascript
matrix[i][j] = Math.min(
    matrix[i - 1][j] + 1,
    matrix[i][j - 1] + 1,
    matrix[i - 1][j - 1] + cost
);
```

JavaScript checks all three possible operations and selects the smallest value.

**Step 6: Return the answer**

```javascript
return matrix[str1.length][str2.length];
```

The last cell contains the final Levenshtein distance.

### Test the algorithm

```javascript
console.log(
    levenshteinDistance("cat", "bat")
);

console.log(
    levenshteinDistance("tata", "tatas")
);

console.log(
    levenshteinDistance("google", "googl")
);
```

Expected output:

```text
1
1
1
```

You now have your basic fuzzy matching algorithm.

# 4. Searching Across Three Company Fields

Your application needs to search using three different fields:

1. Current company name.
2. Previous company name.
3. Company registration number.

Let's imagine your CSV contains the following records.

| Current name | Previous name | Registration number |
| --- | --- | --- |
| Reliance Industries Ltd | Reliance Commercial | U17110MH1973PLC019786 |
| Tata Consultancy Services | Tata Computer Systems | L22210MH1995PLC084781 |
| Infosys Limited | Infosys Technologies | L85110KA1981PLC013115 |

When a user searches for `Infosys Technologies`, the system should find the company through its previous name.

Similarly, when a user enters its registration number, it should find the same company through the registration number.

### Step A: Prepare company data

For demonstration, let's use JavaScript objects:

```javascript
const companies = [
    {
        currentName: "Reliance Industries Ltd",
        previousName: "Reliance Commercial",
        registrationNumber: "U17110MH1973PLC019786",
        state: "Maharashtra",
        status: "Active"
    },

    {
        currentName: "Tata Consultancy Services",
        previousName: "Tata Computer Systems",
        registrationNumber: "L22210MH1995PLC084781",
        state: "Maharashtra",
        status: "Active"
    },

    {
        currentName: "Infosys Limited",
        previousName: "Infosys Technologies",
        registrationNumber: "L85110KA1981PLC013115",
        state: "Karnataka",
        status: "Active"
    }
];
```

These are illustrative records for learning the search logic. Your actual application will use your CSV data.

### Step B: Normalize the search text

Before searching, convert the input into a consistent format.

```javascript
function normalizeText(text) {

    return String(text || "")
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]/g, "");
}
```

For example:

| Original text | Normalized text |
| --- | --- |
| Reliance Industries | relianceindustries |
| RELIANCE INDUSTRIES | relianceindustries |
| Tata-Consultancy | tataconsultancy |

Why do we do this?

Because uppercase/lowercase differences and common punctuation should not prevent a match.

For company registration numbers, this also removes spaces and hyphens.

### Step C: Search across all three fields

```javascript
function searchCompanies(query) {

    let searchText = normalizeText(query);

    if (!searchText) {
        return [];
    }

    return companies.filter(company => {

        let current = normalizeText(company.currentName);

        let previous = normalizeText(company.previousName);

        let registration = normalizeText(
            company.registrationNumber
        );

        return (
            current.includes(searchText) ||
            previous.includes(searchText) ||
            registration.includes(searchText)
        );

    });
}
```

This is your basic multi-field search.

However, this only handles exact and partial text matches. We will add fuzzy matching and ranking next.

# 5. Ranking Results Based on Relevance

This is a very important feature of your project.

Suppose a user searches:

`Reliance Industries`

Your dataset contains:

1. Reliance Industries Limited
2. Reliance Industries Power Limited
3. Reliance Capital Limited
4. Reliance Communications Limited

Which company should appear first?

The answer is the company that most closely matches the user's query.

We can achieve this using a relevance score.

### Recommended ranking priority

| Match type | Priority | Example |
| --- | --- | --- |
| Exact current name | 100 | Reliance Industries Ltd |
| Exact previous name | 95 | Previous registered name |
| Current name starts with query | 85 | Reliance Industries Power |
| Previous name starts with query | 80 | Previous name beginning with Reliance |
| Name contains query | 70 | Reliance Capital |
| Fuzzy current name | 60–75 | Minor spelling mistakes |
| Fuzzy previous name | 50–65 | Similar previous name |
| Registration number | Separate exact/partial priority | Registration number lookup |

These scores are a starting design, not fixed industry standards. We should tune them using your actual dataset.

### Implementing the relevance score

First, create a function to determine similarity.

```javascript
function similarityScore(str1, str2) {

    let distance = levenshteinDistance(str1, str2);

    let maxLength = Math.max(
        str1.length,
        str2.length
    );

    if (maxLength === 0) return 100;

    return Math.round(
        (1 - distance / maxLength) * 100
    );
}
```

For example:

```javascript
console.log(
    similarityScore("reliance", "reliens")
);
```

The function returns a percentage representing how similar two strings are.

Now create a function to calculate company relevance.

```javascript
function getCompanyScore(company, query) {

    let q = normalizeText(query);

    let current = normalizeText(company.currentName);

    let previous = normalizeText(company.previousName);

    let registration = normalizeText(
        company.registrationNumber
    );

    // Exact registration number
    if (registration === q) return 110;

    // Exact current name
    if (current === q) return 100;

    // Exact previous name
    if (previous === q) return 95;

    // Registration number partial match
    if (registration.includes(q) && q.length >= 4) {
        return 90;
    }

    // Current name starts with query
    if (current.startsWith(q)) return 85;

    // Previous name starts with query
    if (previous.startsWith(q)) return 80;

    // Current name contains query
    if (current.includes(q)) return 75;

    // Previous name contains query
    if (previous.includes(q)) return 70;

    // Fuzzy matching
    let currentScore = similarityScore(q, current);

    let previousScore = similarityScore(q, previous);

    if (currentScore >= 75) {
        return 60 + currentScore / 10;
    }

    if (previousScore >= 75) {
        return 50 + previousScore / 10;
    }

    return 0;
}
```

Finally, sort the companies:

```javascript
function rankedSearch(query) {

    return companies

        .map(company => ({
            ...company,

            score: getCompanyScore(company, query)
        }))

        .filter(company => company.score > 0)

        .sort((a, b) => b.score - a.score);
}
```

**How does this work?**

1. Every company receives a relevance score.
2. Companies with zero scores are removed.
3. Remaining companies are sorted.
4. The highest-scoring company appears first.

One improvement we should make in the final implementation is comparing the query against individual name tokens and words, rather than only the complete name. That makes fuzzy matching much more reliable for long company names.

# 6. Avoiding Unrelated Results and Unnecessary Fuzzy Matches

This is where we need to be careful.

Imagine a user searches:

`Apple`

Your dataset contains:

- Apple Industries Limited
- Apple Services Private Limited
- Pineapple Technologies Limited
- ABC Technologies Limited

We don't want unrelated companies appearing just because their names contain similar characters.

I recommend five rules.

### Rule 1: Don't apply fuzzy matching to very short queries

For example:

- `AB` – too short for reliable fuzzy matching.
- `APP` – potentially ambiguous.
- `APPLE` – suitable for fuzzy matching.

```javascript
if (query.length < 4) {
    return exactAndPartialResults;
}
```

Short searches should use exact and partial matching only.

### Rule 2: Set a similarity threshold

```javascript
if (similarityScore(query, companyName) >= 85) {
    // Accept fuzzy match
}
```

A higher threshold means stricter matching.

For your initial project, try 85% and test it against your actual records before finalizing.

### Rule 3: Don't apply fuzzy matching to registration numbers

Registration numbers are identifiers, not ordinary words.

For example:

`U72900JK2020PTC012345`

A registration number should be matched using:

- Exact matching.
- Partial matching.
- Case-insensitive matching.

A one-character mistake in a registration number should not automatically return another company's record.

### Rule 4: Compare words as well as complete names

Company names often contain extra words such as:

- Limited
- Private Limited
- Industries
- Technologies

For example:

`Reliens Industries`

and

`Reliance Industries Limited`

The words are similar, even though the complete names are not identical.

A useful improvement is token-based comparison:

```javascript
function fuzzyNameMatch(query, companyName) {

    let queryWords = normalizeText(query)
        .match(/[a-z0-9]+/g) || [];

    let companyWords = normalizeText(companyName)
        .match(/[a-z0-9]+/g) || [];

    if (queryWords.length === 0) return false;

    return queryWords.every(queryWord => {

        return companyWords.some(companyWord => {

            if (queryWord === companyWord) {
                return true;
            }

            if (queryWord.length < 4) {
                return false;
            }

            return similarityScore(
                queryWord,
                companyWord
            ) >= 85;

        });

    });
}
```

This checks whether every meaningful query word has a matching company-name word.

For example:

- Query: `Reliens Industries`
- Company: `Reliance Industries Limited`
- `Reliens` matches `Reliance`.
- `Industries` matches `Industries`.
- Result: Match.

This is a useful improvement, but token matching alone can still return ambiguous results. We should combine it with the relevance score and matching thresholds.

### Rule 5: Show the best matches first

Don't display hundreds of loosely related companies.

For your 600-record dataset, I recommend:

- Exact matches first.
- Partial matches second.
- Strong fuzzy matches third.
- Remove weak matches.
- Display a helpful no-results message if nothing qualifies.

# 7. Combining Search with State and Company Status Filters

Now let's integrate the search system with your filters.

Imagine the user enters:

`Reliance`

Then selects:

- State: Maharashtra
- Status: Active

Your application should display only companies that satisfy all three conditions.

**Search and filter demonstration**

State

- [x] All States
- [ ] Maharashtra
- [ ] Delhi
- [ ] Karnataka

Status

- [x] All Status
- [ ] Active
- [ ] Inactive

**Matching companies** · (4 results)

**Reliance Industries Ltd**

Maharashtra · (Active)

**Reliance Capital Ltd**

Maharashtra · (Inactive)

**Reliance Power Ltd**

Maharashtra · (Active)

**Reliance Communications Ltd**

Delhi · (Active)

Clear all filters

This is a simplified interactive demonstration using partial name matching, not your actual CSV or fuzzy-search algorithm.

### Actual JavaScript filtering logic

We can implement filtering separately from searching.

```javascript
function applyFilters(results, selectedState, selectedStatus) {

    return results.filter(company => {

        let stateMatch =
            selectedState === "All States" ||
            company.state === selectedState;

        let statusMatch =
            selectedStatus === "All Status" ||
            company.status === selectedStatus;

        return stateMatch && statusMatch;

    });
}
```

### How everything works together

The correct sequence is:

**User enters search query**

↓

**Search all three company fields**

↓

**Calculate relevance scores**

↓

**Remove weak or unrelated matches**

↓

**Apply state and status filters**

↓

**Sort by relevance**

↓

**Display final company results**

In your final implementation, sort the matching companies by score before displaying them. Apply pagination after filtering and sorting.

# 8. Testing the Search Engine

Testing is important because your application must handle different types of searches.

I recommend these eight test cases.

| Test | User input | Expected behaviour |
| --- | --- | --- |
| Exact match | Infosys Limited | Find exact company |
| Partial match | Infosys | Find relevant companies |
| Previous name | Infosys Technologies | Find company through previous name |
| Spelling mistake | Reliens Industries | Find close match |
| Registration number | L85110KA1981PLC013115 | Find exact company |
| Lowercase input | infosys limited | Find same company |
| Unrelated search | XYZUnknownCompany | No results |
| Short query | AB | Avoid fuzzy matching |

### Additional filter tests

| Search | State | Status | Expected |
| --- | --- | --- | --- |
| Reliance | Maharashtra | Active | Active Maharashtra matches |
| Reliance | Delhi | Active | Active Delhi matches |
| Reliance | All States | Inactive | Inactive matches |
| Empty | All States | All Status | Default results or initial message |

### A simple testing function

You can write this in your JavaScript file:

```javascript
function testSearch() {

    const testQueries = [
        "Infosys Limited",
        "Infosys",
        "Infosys Technologies",
        "Reliens Industries",
        "L85110KA1981PLC013115",
        "XYZUnknownCompany"
    ];

    testQueries.forEach(query => {

        let results = rankedSearch(query);

        console.log("Search:", query);

        console.log("Results:", results);

        console.log("-------------------");

    });
}
```

Run:

```javascript
testSearch();
```

Open your browser's Developer Tools and check the Console to see the results.

# 9. Connecting the Search Engine to Your CSV Dataset

So far, we have used JavaScript arrays for demonstration.

Your actual project has approximately 600 company records in a CSV file.

Let's understand how to load that data.

Suppose your CSV looks like this:

```csv
currentName,previousName,registrationNumber,state,status
Infosys Limited,Infosys Technologies,L85110KA1981PLC013115,Karnataka,Active
Reliance Industries Ltd,Reliance Commercial,U17110MH1973PLC019786,Maharashtra,Active
Tata Consultancy Services,Tata Computer Systems,L22210MH1995PLC084781,Maharashtra,Active
```

Save it as:

`data/companies.csv`

### Loading CSV using Vanilla JavaScript

For a simple CSV without commas inside quoted values:

```javascript
let companies = [];

async function loadCompanies() {

    const response = await fetch("data/companies.csv");

    const csvText = await response.text();

    const rows = csvText.trim().split("\n");

    const headers = rows[0].split(",");

    companies = rows.slice(1).map(row => {

        const values = row.split(",");

        let company = {};

        headers.forEach((header, index) => {

            company[header.trim()] =
                values[index]?.trim() || "";

        });

        return company;

    });

    console.log("Companies loaded:", companies.length);
}
```

Call this function when your application starts:

```javascript
loadCompanies();
```

**Important CSV limitation:** This basic parser assumes fields don't contain commas or embedded line breaks. If your actual CSV contains quoted commas, use a proper CSV parsing function written in Vanilla JavaScript. Also adapt the column names to match your actual CSV headers.

For 600 records, loading the dataset into memory and searching it in JavaScript is perfectly reasonable.

# 10. Recommended Final Search Architecture

I recommend organizing your search functionality into these separate responsibilities:

**Company Finder – Search Engine Architecture**

**companies.csv**

Source of company records

---

**data-loader.js**

Loads CSV and prepares company objects

---

**search.js**

1. Text normalization

2. Exact and partial matching

3. Levenshtein distance

4. Fuzzy matching and relevance scoring

---

**filters.js**

State and company status filtering

---

**pagination.js**

Controls how many results appear per page

---

**Results displayed in HTML**

Company cards, registration numbers and status

## Final recommendations for your project

| Feature | Recommended approach |
| --- | --- |
| Current name search | Exact + partial + fuzzy |
| Previous name search | Exact + partial + fuzzy |
| Registration number | Exact + partial |
| Spelling mistakes | Levenshtein Distance |
| Relevance ranking | Weighted scoring |
| Unrelated results | Threshold + token matching |
| State filter | JavaScript filtering |
| Status filter | JavaScript filtering |
| Dataset | CSV |
| Result display | Dynamic HTML cards |

**One technical improvement:** In the token-based example above, preserve spaces while splitting company names into words. Use a separate helper:

```javascript
function getWords(text) {
    return String(text || "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, " ")
        .trim()
        .split(/\s+/)
        .filter(Boolean);
}
```

Use `getWords()` inside `fuzzyNameMatch()` instead of normalizing away all spaces first.

This will ensure that `Reliens Industries` can be compared word by word against `Reliance Industries Limited`.

---

## What you should understand before implementation

You have now covered the main concepts:

1. Fuzzy searching – Finding similar company names.
2. Levenshtein Distance – Measuring spelling differences.
3. Normalization – Making searches consistent.
4. Multi-field searching – Searching three company fields.
5. Relevance ranking – Displaying the best matches first.
6. Thresholds – Preventing unrelated results.
7. Filtering – Combining search with state and status.
8. Testing – Checking different search scenarios.

**My recommendation:** Before writing the complete search engine, inspect your actual CSV headers and a few sample records. This will help us build the search logic around your real dataset rather than assuming column names or data formats.

The next implementation milestone should be a working `search.js` that loads your CSV, searches all three fields, handles spelling mistakes and returns ranked results.

* * *

**You:**

I am developing a Smart Company Finder using HTML, CSS, and Vanilla JavaScript. My application uses a CSV dataset containing approximately 600 company records.

I want to understand how to build an intelligent search feature that can find companies even when users make small spelling mistakes.

Please explain the following concepts in the context of my project:

1. What is fuzzy searching, and why is it useful?
2. What is the Levenshtein distance algorithm?
3. How does fuzzy matching identify spelling mistakes?
4. How can users search by current company name, previous company name, and company registration number?
5. What is relevance-based ranking, and how can the best matching results appear first?
6. How can I prevent unrelated companies from appearing in search results?
7. How should fuzzy search work together with state and company status filters?
8. How can I test exact matches, partial matches, spelling mistakes, and unsuccessful searches?

Use simple company-name examples and explain the logic step by step. Include Vanilla JavaScript code examples where useful, explaining each important part.

Keep the solution beginner-friendly and specific to my project. Do not use React, external libraries, or frameworks.

* * *

**ChatGPT:**

# Smart Company Finder – Intelligent Fuzzy Search System

In your Smart Company Finder project, we want to build a search engine that understands what the user is trying to find, even if the user makes small spelling mistakes.

Your application has approximately 600 company records in a CSV dataset. Users should be able to search using:

1. Current company name.
2. Previous company name.
3. Company registration number.

We will use **Vanilla JavaScript** to implement this functionality without React, Bootstrap, or external libraries.

The recommended search approach is:

**User enters search query**

↓

**Normalize search text**

↓

**Exact and partial matching**

↓

**Fuzzy matching using Levenshtein**

↓

**Relevance-based ranking**

↓

**State and status filters**

↓

**Display best matching companies**

Let's understand every part.

# 1. What is fuzzy searching?

Fuzzy searching is a technique that finds similar words even when they are not exactly the same.

Let's take an example.

Suppose your CSV contains:

**Reliance Industries Limited**

A user searches for:

`Reliens Industries`

Notice the spelling mistake:

- Actual: Reliance
- User input: Reliens

A normal search may not find the company because the spelling is different.

Fuzzy search can recognize that both names are similar and return the correct company.

### More examples

| User input | Actual company name | Expected result |
| --- | --- | --- |
| Reliens Industries | Reliance Industries | Match |
| Tata Consltancy | Tata Consultancy Services | Match |
| Infosys Technologys | Infosys Technologies | Match |
| Wipro Limitd | Wipro Limited | Match |
| Unknown XYZ Company | No matching company | No results |

### Why do we need it?

Imagine someone searching for a registered company.

They might:

- Make spelling mistakes.
- Forget some letters.
- Type only part of the company name.
- Enter a previous company name.
- Use uppercase or lowercase letters.

Fuzzy searching makes your Company Finder more user-friendly.

**In simple words:** Normal search looks for the same text. Fuzzy search looks for similar text.

# 2. What is the Levenshtein Distance Algorithm?

Levenshtein Distance is an algorithm that calculates how many character changes are needed to convert one word into another.

It uses three operations:

**+** · **Insertion**

Add a missing character.

TATA → TATAS (distance 1)

---

**−** · **Deletion**

Remove an extra character.

GOOGLE → GOOGE (distance 1)

---

**↔** · **Substitution**

Replace one character with another.

CAT → BAT (distance 1)

### Example: Reliance vs Reliens

Let's compare:

- Original: RELIANCE
- User input: RELIENS

The algorithm calculates the minimum number of operations required.

In this example:

1. Replace E with S.
2. Delete the final E.

Distance = 2.

The smaller the distance, the more similar the words.

| Distance | Interpretation |
| --- | --- |
| 0 | Exact match |
| 1 | Very similar |
| 2 | Similar |
| 3 | Less similar |
| 4 or more | Often unrelated |

These are guidelines, not fixed rules. A distance of 2 means something different for a four-letter word than for a 30-letter company name.

# 3. How does fuzzy matching identify spelling mistakes?

The basic process is:

1. Receive the user's search query.
2. Convert it to lowercase.
3. Remove unnecessary spaces and punctuation.
4. Compare it with company names.
5. Calculate Levenshtein Distance.
6. Decide whether the similarity is sufficient.
7. Return relevant companies.

### Step A: Normalize text

```javascript
function normalizeText(text) {

    return String(text || "")
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]/g, "");
}
```

For example:

| Original | Normalized |
| --- | --- |
| RELIANCE | reliance |
| Reliance | reliance |
| Tata-Consultancy | tataconsultancy |
| Infosys Limited | infosyslimited |

This prevents differences in capitalization and punctuation from affecting the search.

### Step B: Implement Levenshtein Distance

Here is the actual JavaScript function.

```javascript
function levenshteinDistance(str1, str2) {

    let matrix = [];

    // Initialize first column
    for (let i = 0; i <= str1.length; i++) {
        matrix[i] = [i];
    }

    // Initialize first row
    for (let j = 0; j <= str2.length; j++) {
        matrix[0][j] = j;
    }

    // Compare characters
    for (let i = 1; i <= str1.length; i++) {

        for (let j = 1; j <= str2.length; j++) {

            let cost =
                str1[i - 1] === str2[j - 1] ? 0 : 1;

            matrix[i][j] = Math.min(

                matrix[i - 1][j] + 1,

                matrix[i][j - 1] + 1,

                matrix[i - 1][j - 1] + cost

            );
        }
    }

    return matrix[str1.length][str2.length];
}
```

### Understanding the important code

`matrix` stores the calculated distances.

`cost` determines whether two characters are equal.

`Math.min()` selects the cheapest operation among insertion, deletion and substitution.

Finally, the function returns the distance stored in the last matrix cell.

### Step C: Calculate similarity percentage

We can convert the distance into a percentage.

```javascript
function similarityScore(str1, str2) {

    let distance = levenshteinDistance(str1, str2);

    let maxLength = Math.max(
        str1.length,
        str2.length
    );

    if (maxLength === 0) return 100;

    return Math.round(
        (1 - distance / maxLength) * 100
    );
}
```

For example:

```javascript
console.log(
    similarityScore("reliance", "reliens")
);
```

This gives a similarity score of approximately 75%.

Similarity is a normalized measure of character-edit distance, not a probability that the result is correct.

# 4. Searching by Current Name, Previous Name and Registration Number

Your application must search all three fields.

Let's assume your CSV contains these columns:

| Current Name | Previous Name | Registration Number |
| --- | --- | --- |
| Infosys Limited | Infosys Technologies | L85110KA1981PLC013115 |
| Reliance Industries | Reliance Commercial | U17110MH1973PLC019786 |
| Tata Consultancy Services | Tata Computer Systems | L22210MH1995PLC084781 |

We first convert the CSV records into JavaScript objects.

For demonstration:

```javascript
const companies = [
    {
        currentName: "Infosys Limited",
        previousName: "Infosys Technologies",
        registrationNumber: "L85110KA1981PLC013115",
        state: "Karnataka",
        status: "Active"
    },

    {
        currentName: "Reliance Industries",
        previousName: "Reliance Commercial",
        registrationNumber: "U17110MH1973PLC019786",
        state: "Maharashtra",
        status: "Active"
    }
];
```

### Search all three fields

We should use different matching rules for names and registration numbers.

```javascript
function searchCompanyFields(company, query) {

    let q = normalizeText(query);

    let current = normalizeText(company.currentName);

    let previous = normalizeText(company.previousName);

    let registration = normalizeText(
        company.registrationNumber
    );

    return (
        current.includes(q) ||
        previous.includes(q) ||
        registration.includes(q)
    );
}
```

For example:

- Search `Infosys` → finds current name.
- Search `Infosys Technologies` → finds previous name.
- Search `L85110KA1981PLC013115` → finds registration number.

For registration numbers, use exact and partial matching rather than fuzzy matching. A registration number is an identifier, so approximate matches could lead to the wrong company.

# 5. What is Relevance-Based Ranking?

Imagine your dataset contains these companies:

1. Reliance Industries Limited
2. Reliance Power Limited
3. Reliance Capital Limited
4. Reliance Communications Limited

The user searches:

`Reliance Industries`

All four companies contain the word Reliance, but the first company is the closest match.

Relevance-based ranking means displaying the most relevant results before less relevant ones.

### Recommended priority

| Match type | Example score |
| --- | --- |
| Exact current name | 100 |
| Exact previous name | 95 |
| Exact registration number | 110 |
| Current name starts with query | 85 |
| Previous name starts with query | 80 |
| Current name contains query | 75 |
| Strong fuzzy current-name match | 70 |
| Strong fuzzy previous-name match | 65 |

These are starting weights. You should test them against your actual dataset.

### Implement a relevance function

```javascript
function getCompanyScore(company, query) {

    let q = normalizeText(query);

    let current = normalizeText(company.currentName);

    let previous = normalizeText(company.previousName);

    let registration = normalizeText(
        company.registrationNumber
    );

    if (registration === q) return 110;

    if (current === q) return 100;

    if (previous === q) return 95;

    if (registration.includes(q) && q.length >= 4) {
        return 90;
    }

    if (current.startsWith(q)) return 85;

    if (previous.startsWith(q)) return 80;

    if (current.includes(q)) return 75;

    if (previous.includes(q)) return 70;

    let currentScore = similarityScore(q, current);

    let previousScore = similarityScore(q, previous);

    if (currentScore >= 85) {
        return 60 + currentScore / 10;
    }

    if (previousScore >= 85) {
        return 50 + previousScore / 10;
    }

    return 0;
}
```

### Sort results

```javascript
function rankedSearch(query) {

    return companies

        .map(company => ({

            ...company,

            score: getCompanyScore(company, query)

        }))

        .filter(company => company.score > 0)

        .sort((a, b) => b.score - a.score);
}
```

What happens here?

1. Every company receives a score.
2. Companies with zero scores are removed.
3. Companies are sorted from highest to lowest score.
4. Best matching companies appear first.

**A technical limitation to remember:** This simple scoring function compares whole normalized names. It is a starting implementation, not a complete production search engine. For longer names, comparing individual words is more reliable.

# 6. How to Prevent Unrelated Companies from Appearing

Fuzzy search can sometimes produce incorrect matches.

For example, if a user searches `Apple`, the system should not return every company containing similar letters.

I recommend the following protections.

**A. Minimum query length**

Avoid fuzzy matching for very short queries.

```javascript
if (query.length < 4) {
    // Use exact and partial matching only
}
```

**B. Similarity threshold**

Only accept strong fuzzy matches.

```javascript
if (similarityScore(query, companyName) >= 85) {

    // Accept fuzzy match

}
```

**C. Separate registration number matching**

Never use name-based fuzzy matching for registration numbers.

**D. Word-based matching**

Compare meaningful words individually.

For example:

- Search: `Reliens Industries`
- Actual: `Reliance Industries Limited`

The system should compare `Reliens` with `Reliance` and `Industries` with `Industries`.

Here is a beginner-friendly function:

```javascript
function getWords(text) {

    return String(text || "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, " ")
        .trim()
        .split(/\s+/)
        .filter(Boolean);
}
```

Then:

```javascript
function fuzzyNameMatch(query, companyName) {

    let queryWords = getWords(query);

    let companyWords = getWords(companyName);

    if (!queryWords.length) return false;

    return queryWords.every(queryWord => {

        return companyWords.some(companyWord => {

            if (queryWord === companyWord) {
                return true;
            }

            if (queryWord.length < 4) {
                return false;
            }

            return similarityScore(
                queryWord,
                companyWord
            ) >= 85;

        });

    });
}
```

This checks whether every query word has a sufficiently similar word in the company name.

For your final system, combine this with relevance ranking so that weak or ambiguous results are not displayed unnecessarily.

# 7. Combining Fuzzy Search with State and Company Status Filters

Your Company Finder also needs two filters:

- State
- Company Status

Suppose the user searches for:

`Reliance`

And selects:

- State: Maharashtra
- Status: Active

The system should return only companies that match the search and satisfy both filters.

### JavaScript implementation

```javascript
function applyFilters(
    results,
    selectedState,
    selectedStatus
) {

    return results.filter(company => {

        let stateMatch =
            selectedState === "All States" ||
            company.state === selectedState;

        let statusMatch =
            selectedStatus === "All Status" ||
            company.status === selectedStatus;

        return stateMatch && statusMatch;

    });
}
```

### Complete execution sequence

```javascript
function performSearch(
    query,
    selectedState,
    selectedStatus
) {

    let results = rankedSearch(query);

    results = applyFilters(
        results,
        selectedState,
        selectedStatus
    );

    return results;
}
```

The flow is:

1. User enters a search query.
2. Search engine finds matching companies.
3. Relevance scores are calculated.
4. Results are ranked.
5. State filter is applied.
6. Company status filter is applied.
7. Final results are displayed.

In the complete application, pagination should happen after these operations.

# 8. How to Test Your Search Engine

Testing is essential because your project must handle correct and incorrect inputs.

Here is a practical testing table.

| Test case | Search input | Expected result |
| --- | --- | --- |
| Exact match | Infosys Limited | Exact company appears first |
| Partial match | Infosys | Relevant Infosys companies |
| Previous name | Infosys Technologies | Find company through old name |
| Spelling mistake | Reliens Industries | Find Reliance Industries |
| Registration number | L85110KA1981PLC013115 | Exact registration match |
| Lowercase | infosys limited | Same exact company |
| Unknown company | XYZUnknownCompany | No results |
| Short query | AB | No fuzzy matching |

### Test using JavaScript

```javascript
function testSearch() {

    const testQueries = [

        "Infosys Limited",

        "Infosys",

        "Infosys Technologies",

        "Reliens Industries",

        "L85110KA1981PLC013115",

        "XYZUnknownCompany"

    ];

    testQueries.forEach(query => {

        console.log("Searching:", query);

        let results = rankedSearch(query);

        console.log("Found:", results);

        console.log("--------------------");

    });
}
```

Run:

```javascript
testSearch();
```

Open your browser's Developer Tools and check the Console.

### Additional filter testing

| Search | State | Status |
| --- | --- | --- |
| Reliance | Maharashtra | Active |
| Reliance | Delhi | Active |
| Reliance | All States | Inactive |
| Infosys | Karnataka | Active |

Verify that only records satisfying the selected conditions appear.

---

# 9. Recommended Project File Structure

For your approximately 600 company records, I recommend this structure:

```text
Company-Finder/
│
├── index.html
│
├── css/
│   ├── style.css
│   └── responsive.css
│
├── js/
│   ├── data-loader.js
│   ├── search.js
│   ├── fuzzy-search.js
│   ├── filters.js
│   ├── pagination.js
│   └── script.js
│
├── data/
│   └── companies.csv
│
└── assets/
    ├── images/
    └── icons/
```

| File | Responsibility |
| --- | --- |
| data-loader.js | Load CSV records |
| search.js | Search all company fields |
| fuzzy-search.js | Levenshtein and similarity |
| filters.js | State and status filtering |
| pagination.js | Pagination |
| script.js | Connect all functions |

This makes your project easier to understand, debug and maintain.

**Note:** When loading the CSV using `fetch()`, run the application through a local development server rather than opening the HTML file directly.

# 10. Final Understanding: What You Are Building

**Smart Company Finder**

(Search engine design)

**Multi-field search**

Current name, previous name and registration number.

**Fuzzy matching**

Recognizes small spelling mistakes.

**Relevance ranking**

Best matches appear first.

**Smart filtering**

State and company status.

## Important concepts to remember

| Concept | Simple meaning |
| --- | --- |
| Fuzzy Search | Finds similar names |
| Levenshtein Distance | Counts character changes |
| Normalization | Makes text consistent |
| Similarity Score | Measures how close two strings are |
| Relevance Ranking | Puts the best results first |
| Threshold | Prevents weak matches |
| Filtering | Narrows down results |

## What I recommend doing next

Build the search engine in small stages instead of writing everything in one file.

Your first implementation milestone should be:

1. Load your actual 600-record CSV.
2. Display the number of loaded companies.
3. Implement exact and partial searching.
4. Add Levenshtein-based fuzzy matching.
5. Add relevance ranking.
6. Connect state and status filters.
7. Test all search scenarios.

**One important thing:** The actual CSV structure matters. Before implementing the final algorithm, check your CSV column headings and sample records so that the code works with your real company data rather than assumed column names.

* * *

**You:**

I have developed a Smart Company Finder web application using HTML5, CSS3, Vanilla JavaScript, and a CSV dataset containing approximately 600 company records.

The application includes:

- Company search by current name, previous name, and registration number.
- Fuzzy matching for minor spelling mistakes.
- Relevance-based search result ranking.
- Company information displayed in result cards.
- State and company status filters.
- Pagination.
- A Clear Search button.
- Responsive design for different screen sizes.

I now want to review the quality and reliability of my project before considering it complete.

Please guide me through the following:

1. Create a detailed testing checklist for all project features.
2. Explain how to test exact matches, partial matches, spelling mistakes, and unsuccessful searches.
3. Explain how to test state and company status filters.
4. Explain how to identify and fix common HTML, CSS, and JavaScript errors.
5. Explain how to test the application on mobile, tablet, and desktop.
6. Identify possible performance, usability, and data-handling issues.
7. Suggest improvements that can make the application more reliable and user-friendly.

Keep the explanation practical, beginner-friendly, and specific to my project. Focus on testing, debugging, and code quality rather than teaching me basic GitHub or deployment steps.

* * *

**ChatGPT:**

# Smart Company Finder – Testing, Debugging &amp; Quality Assurance

You have reached an important stage of your project: **Quality Assurance (QA) and Testing**\.

Your Smart Company Finder uses HTML5, CSS3, Vanilla JavaScript and a CSV dataset of approximately 600 company records.

Before considering it complete, you need to verify that every feature works correctly, search results are reliable, the interface is responsive, and the application handles unexpected situations properly.

In software development, this stage is called **Software Testing and Quality Assurance**\.

The objective is not just to check whether the application opens. It is to make sure that users can search for companies accurately and receive reliable results.

## 1\. Complete testing checklist

I recommend dividing your testing into eight categories.

## Project testing checklist

Tick each item as you test your application.

**Testing progress**

# /

[Reset checklist]

This checklist covers the major features of your project.

# 2\. Testing different search scenarios

Your search engine is the most important component of this application.

You should test four main types of searches.

## A. Exact matching

Exact matching means the user enters the same company name stored in the dataset.

Example\:

(Test case 01)

**Exact company-name search**

Search input

**Infosys Limited**

(Match)

**Expected result\:**

- Infosys Limited appears.
- Its registration number is correct.
- Company status is correct.
- It appears above weaker matches.

Test current names, previous names and registration numbers separately.

## B. Partial matching

Partial matching means entering only part of a company name.

Example\:

| Search input | Expected company |
|--------|--------|
| Reliance | Reliance Industries |
| Infosys | Infosys Limited |
| Tata Cons | Tata Consultancy Services |
| Wipro | Wipro Limited |

Check that the application returns relevant results rather than requiring the complete company name.

## C. Spelling mistakes

This tests your Levenshtein algorithm.

| Correct name | Incorrect search |
|--------|--------|
| Reliance | Reliens |
| Consultancy | Consltancy |
| Industries | Industires |
| Technologies | Technologys |

Check these things\:

1. Does the correct company appear?
2. Does the system rank it appropriately?
3. Are unrelated companies excluded?
4. Does the search still work for correctly spelled names?

Remember: a fuzzy match should be a helpful suggestion, not a guarantee that two companies are the same.

## D. Unsuccessful searches

Try searching\:

- XYZUnknownCompany
- Random123456
- Unknown Industries

Expected behaviour\:

**No companies found**

We couldn't find any matching companies. Please check your spelling or try another company name or registration number.

Your application should never display random companies just to fill the results section.

# 3\. Testing State and Company Status Filters

Your application contains two important filters.

- State: Jammu &amp; Kashmir, Maharashtra, Delhi, Karnataka, etc.
- Company Status: Active, Inactive, etc.

You must test them independently and together.

### A. State filter testing

Suppose your dataset contains\:

| Company | State |
|--------|--------|
| Infosys Limited | Karnataka |
| Reliance Industries | Maharashtra |
| Tata Consultancy Services | Maharashtra |
| Wipro Limited | Karnataka |

Select Maharashtra.

Expected output\:

- Reliance Industries
- Tata Consultancy Services

Infosys and Wipro should not appear.

### B. Company status testing

Suppose your dataset contains\:

| Company | Status |
|--------|--------|
| Company A | Active |
| Company B | Inactive |
| Company C | Active |
| Company D | Inactive |

Select Active.

Expected output: Company A and Company C only.

### C. Combined filter testing

This is particularly important.

| Search | State | Status | Expected |
|--------|--------|--------|--------|
| Reliance | Maharashtra | Active | Matching active companies |
| Tata | Karnataka | Active | Matching active companies |
| Infosys | All States | Active | Active Infosys matches |
| Wipro | Delhi | Inactive | Only matching inactive Delhi companies |

### D. Edge cases

Also test\:

- Select a state with zero matching companies.
- Change the state after performing a search.
- Change status without clearing the search.
- Select All States.
- Select All Status.
- Change both filters several times.

**Important\:** When filters change, the pagination should reset to page 1. Otherwise, a user might remain on page 5 even though the filtered results contain only one page.

# 4\. Identifying and Fixing HTML, CSS and JavaScript Errors

Debugging means identifying problems in your code and correcting them.

You should know how to inspect three areas.

## A. HTML errors

Common problems\:

| Problem | Possible solution |
|--------|--------|
| Button does nothing | Check button type and event listener |
| Search input missing | Check input ID and HTML structure |
| Result cards not visible | Check the results container |
| Dropdown not working | Check select options and IDs |
| Incorrect page structure | Check opening and closing tags |

Example\:

Incorrect\:

```html
<input id="searchBox">
```

JavaScript\:

```javascript
const searchInput =
    document.getElementById("searchInput");
```

Here, the IDs are different.

Correct\:

```html
<input id="searchInput">
```

```javascript
const searchInput =
    document.getElementById("searchInput");
```

HTML and JavaScript must refer to the same element.

## B. CSS errors

Common problems\:

| Problem | Possible solution |
|--------|--------|
| Cards overlap | Check Grid and Flexbox settings |
| Text goes outside card | Use `overflow-wrap: anywhere` |
| Mobile layout breaks | Check media queries |
| Buttons are too large | Adjust padding and width |
| Horizontal scrolling | Check fixed widths and margins |
| Elements disappear | Check display, visibility and positioning |

Example\:

If your company name is very long, it might overflow the card.

Use\:

```css
.company-name {
    overflow-wrap: anywhere;
    word-break: normal;
}
```

For responsive containers\:

```css
.container {
    width: 90%;
    max-width: 1200px;
    margin: auto;
}
```

## C. JavaScript errors

JavaScript errors are especially important because your search, filtering and pagination depend on them.

Common problems\:

| Error/problem | Meaning | Solution |
|--------|--------|--------|
| `Cannot read properties of null` | Element not found | Check HTML IDs |
| `companies is not defined` | Variable unavailable | Check scope and initialization |
| `fetch failed` | CSV couldn't load | Check file path and server |
| `undefined` values | Missing CSV fields | Validate headers and records |
| Duplicate results | Records added repeatedly | Reset results before rendering |
| Incorrect ranking | Scoring logic issue | Inspect individual scores |
| Filter not working | Incorrect condition | Check state/status comparisons |

### How to debug JavaScript

Use these three methods.

**1\. console.log()**

```javascript
console.log("Search started");

console.log("Search query:", query);

console.log("Companies:", companies);

console.log("Results:", results);
```

This helps you understand what is happening inside the program.

**2\. console.error()**

```javascript
if (!companies.length) {
    console.error("Company dataset is empty");
}
```

Use it to identify unexpected situations.

**3\. Browser Developer Tools**

image_group{"query":["Chrome DevTools browser developer console JavaScript errors inspection screenshot"],"aspect_ratio":"16:9","layout":"carousel","num_per_query":1}

Open Developer Tools in Chrome\:

1. Open your application.
2. Open the browser menu or press F12 on a computer.
3. Select Console.
4. Check red error messages.
5. Select Network to inspect failed CSV and JavaScript file requests.
6. Select Elements to inspect the HTML and CSS.

On mobile, you can also test using Chrome's responsive device mode on a computer.

## D. Handling CSV loading errors

Your application depends on a CSV file, so it should not silently fail when that file is missing.

Use error handling\:

```javascript
async function loadCompanies() {

    try {

        const response = await fetch(
            "data/companies.csv"
        );

        if (!response.ok) {
            throw new Error("CSV file not found");
        }

        const csvText = await response.text();

        console.log("CSV loaded successfully");

        // Parse CSV here

    } catch (error) {

        console.error(
            "Dataset loading failed:",
            error
        );

        // Show an error message to the user
    }
}
```

This is better than allowing the application to fail without explaining why.

# 5\. Testing Mobile, Tablet and Desktop

Your application should work on different devices.

I recommend testing three main screen sizes.

image_group{"query":["desktop widescreen professional company search dashboard web UI"],"aspect_ratio":"5:4","layout":"carousel","num_per_query":1}

**Desktop testing**

(Recommended: 1366px+)

- Search bar should be wide.
- Filters should appear side by side.
- Company cards should use available space.
- Pagination should remain aligned.

---

image_group{"query":["tablet landscape responsive business directory dashboard web interface"],"aspect_ratio":"5:4","layout":"carousel","num_per_query":1}

**Tablet testing**

(Recommended: 768px)

- Cards should resize.
- Filters should remain readable.
- Buttons should not overlap.
- Text should not become too small.

---

image_group{"query":["mobile smartphone responsive company search website interface"],"aspect_ratio":"5:4","layout":"carousel","num_per_query":1}

**Mobile testing**

(Recommended: 375px)

- Search controls should stack vertically.
- Cards should fit the screen.
- No horizontal scrolling.
- Buttons should be easy to tap.

### Recommended CSS breakpoints

```css
/* Mobile */
@media (max-width: 600px) {

    .filters {
        grid-template-columns: 1fr;
    }

    .search-controls {
        flex-direction: column;
    }

}

/* Tablet */
@media (min-width: 601px)
and (max-width: 900px) {

    .filters {
        grid-template-columns: repeat(2, 1fr);
    }

}

/* Desktop */
@media (min-width: 901px) {

    .container {
        max-width: 1200px;
        margin: auto;
    }

}
```

### What should you physically test?

- Rotate your phone between portrait and landscape.
- Enter a very long company name.
- Open dropdowns on mobile.
- Scroll through multiple result cards.
- Navigate between pagination pages.
- Try Clear Search.
- Check whether buttons remain accessible.
- Check whether the page has unwanted horizontal scrolling.

Do not rely only on resizing the browser. Test on a real phone as well, if possible.

# 6\. Possible Performance, Usability and Data-Handling Issues

Even though your dataset has only approximately 600 records, there are several things worth checking.

## A. Performance issues

| Potential issue | Why it happens | Improvement |
|--------|--------|--------|
| Slow search | Recalculating fuzzy scores unnecessarily | Optimize matching |
| Repeated calculations | Same company compared repeatedly | Cache normalized fields |
| Slow rendering | Creating too many DOM elements | Use pagination |
| Search lag | Searching on every keystroke | Add a short debounce |
| Large CSV | More data than expected | Load and parse efficiently |

For 600 records, a straightforward JavaScript search should generally be manageable. Optimize based on actual measurements rather than assuming performance problems.

### Useful improvement: Cache normalized names

Instead of normalizing every company name on every search, prepare the normalized values once when loading the CSV.

```javascript
const preparedCompanies = companies.map(company => ({

    ...company,

    normalizedCurrent: normalizeText(
        company.currentName
    ),

    normalizedPrevious: normalizeText(
        company.previousName
    ),

    normalizedRegistration: normalizeText(
        company.registrationNumber
    )

}));
```

Now your search functions can reuse these values.

This reduces repeated work.

## B. Usability issues

Your application should be understandable to someone who has never used it before.

| Potential issue | Improvement |
|--------|--------|
| Unclear search field | Add placeholder instructions |
| No feedback during loading | Show a loading message |
| No-results screen looks empty | Show helpful guidance |
| Too many results | Use pagination |
| Confusing status labels | Use clear badges |
| Unclear previous company name | Label it separately |
| No way to reset filters | Provide Clear Search |
| No keyboard support | Support Enter and Tab |

For example, instead of an empty results area, display\:

**No matching companies found**

Try\:

- Checking the company spelling.
- Searching by registration number.
- Removing some filters.

## C. Data-handling issues

This is particularly important because your project uses company registration data.

Check the following\:

**1\. Duplicate records**

Two records with the same registration number may cause duplicate results.

**2\. Missing values**

Some companies may not have a previous name.

Your application should not display\:

`Previous Name: undefined`

Instead, display\:

`Previous Name: Not available`

**3\. Incorrect data types**

Registration numbers should be treated as strings, not numbers.

Why?

Because they can contain letters and leading zeros.

**4\. CSV formatting**

Your CSV might contain\:

- Commas inside company names.
- Quoted values.
- Empty fields.
- Extra spaces.
- Different column headings.

A basic `split(",")` parser cannot correctly handle every valid CSV format. Make sure your parser supports quoted fields and embedded commas.

**5\. Data accuracy**

Do not assume that a fuzzy result is the correct legal entity. Display the registration number prominently so users can distinguish companies with similar names.

**6\. Safe HTML rendering**

Avoid inserting company data directly through `innerHTML`\.

Prefer\:

```javascript
const nameElement =
    document.createElement("h3");

nameElement.textContent =
    company.currentName;
```

This prevents company data containing HTML-like text from being interpreted as executable markup.

# 7\. Improvements to Make Your Application More Reliable

Here are the improvements I would prioritize before declaring the project complete.

**1\. Improve search accuracy**

- Exact matches should always rank above fuzzy matches.
- Compare individual company-name words.
- Prevent fuzzy matching on very short queries.
- Never fuzzy-match registration numbers.

---

**2\. Improve dataset reliability**

- Validate all CSV columns.
- Detect duplicate registration numbers.
- Handle missing company information.
- Preserve registration numbers as strings.

---

**3\. Improve performance**

- Normalize company names once.
- Avoid unnecessary DOM updates.
- Use pagination.
- Measure search execution time.

---

**4\. Improve accessibility**

- Add labels to inputs.
- Support keyboard navigation.
- Use readable color contrast.
- Add visible focus indicators.

---

**5\. Improve error handling**

- Handle missing CSV files.
- Display loading and error messages.
- Handle empty search queries.
- Prevent invalid pagination.

## 8\. Additional testing: Important edge cases

These are tests that beginner developers often forget.

| Scenario | Expected behaviour |
|--------|--------|
| CSV contains zero records | Show dataset unavailable or empty message |
| CSV contains duplicate companies | Detect and report duplicates |
| Previous name is empty | Search current name normally |
| Search has only spaces | Ask user to enter a query |
| User repeatedly clicks Search | No duplicate result cards |
| User changes filters on page 5 | Return to page 1 |
| Only one result exists | Disable unnecessary pagination |
| Last page contains fewer records | Display remaining records correctly |
| Search has special characters | Normalize safely |
| Company name contains HTML-like text | Display it as plain text |
| CSV fails to load | Display an understandable error |

## 9\. Final quality assessment

I recommend evaluating your application against these criteria.

| Quality area | What you should achieve |
|--------|--------|
| Functionality | All features work correctly |
| Search accuracy | Relevant companies appear |
| Ranking | Best matches appear first |
| Data integrity | No incorrect or duplicate records |
| Performance | Search feels responsive |
| Usability | Users understand the interface |
| Responsiveness | Works on mobile, tablet and desktop |
| Reliability | Handles errors without crashing |

### Suggested completion criteria

## Company Finder QA sign-off

(Ready for final review when all pass)

- [ ] All major search test cases pass.
- [ ] Current and previous company names work.
- [ ] Registration-number searches work.
- [ ] Fuzzy matching avoids unrelated results.
- [ ] Relevance ranking is consistent.
- [ ] Both filters work independently and together.
- [ ] Pagination works after filtering.
- [ ] Clear Search resets the application correctly.
- [ ] No critical JavaScript errors.
- [ ] CSV data is validated.
- [ ] Mobile, tablet and desktop layouts work.
- [ ] Missing data and loading errors are handled.

## 10\. How to document your testing for your project report

You should maintain a small testing report.

Use this format\:

| Test ID | Feature | Expected result | Actual result | Status |
|--------|--------|--------|--------|--------|
| TC01 | Exact search | Correct company | Correct company | Pass |
| TC02 | Fuzzy search | Close match found | Close match found | Pass |
| TC03 | State filter | Only selected state | Only selected state | Pass |
| TC04 | Status filter | Only active records | Only active records | Pass |
| TC05 | Pagination | Correct next page | Incorrect page | Fail |

These are illustrative entries. Replace the actual results and statuses with what you observe during testing.

Whenever a test fails\:

1. Record the problem.
2. Identify the responsible code.
3. Correct the issue.
4. Run the same test again.
5. Check that the fix has not broken another feature.

This last step is called **regression testing**\.

---

## My final recommendation

For your Smart Company Finder, I would prioritize these five things before completion\:

1. **Search accuracy\:** Make sure fuzzy matching does not return unrelated companies.
2. **Data integrity\:** Verify all 600 records and registration numbers.
3. **Filter reliability\:** Make sure searching and filtering work together.
4. **Responsive design\:** Test the actual application on different devices.
5. **Error handling\:** Make sure the application behaves properly when data is missing or inputs are invalid.

Once these are verified, your project will have a much stronger foundation.

**One useful next step\:** Test your actual CSV and JavaScript files together. If you upload your project ZIP or its HTML, CSS, JavaScript and CSV files, I can perform a code review, identify actual bugs, check the search logic and prepare a feature-by-feature testing report rather than relying only on hypothetical examples.
