// STEP 1: Store company data

let companies = [];
let filteredCompanies = [];
let currentPage = 1;
const companiesPerPage = 10;


// STEP 2: Select HTML elements

const searchInput = document.getElementById("searchInput");
const clearBtn = document.getElementById("clearBtn");
const stateFilter = document.getElementById("stateFilter");
const statusFilter = document.getElementById("statusFilter");
const dataStatus = document.getElementById("dataStatus");
const results = document.getElementById("results");
const resultCount = document.getElementById("resultCount");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const pageInfo = document.getElementById("pageInfo");
const pagination = document.getElementById("pagination");


// STEP 3: Load CSV data

async function loadCompanies() {

    try {

        const response = await fetch("companies.csv");

        if (!response.ok) {
            throw new Error("CSV file not found");
        }

        const csvText = await response.text();

        companies = parseCSV(csvText);

        populateFilters();

        dataStatus.textContent =
            `Successfully loaded ${companies.length} companies.`;

        console.log("Total companies:", companies.length);

        searchCompanies();

    } catch (error) {

        console.error(error);

        dataStatus.textContent =
            "Unable to load company data.";

    }

}


// STEP 4: Parse CSV safely

function parseCSV(text) {

    const rows = [];
    let row = [];
    let value = "";
    let insideQuotes = false;

    for (let i = 0; i < text.length; i++) {

        const char = text[i];
        const nextChar = text[i + 1];

        if (char === '"' && insideQuotes && nextChar === '"') {

            value += '"';
            i++;

        } else if (char === '"') {

            insideQuotes = !insideQuotes;

        } else if (char === "," && !insideQuotes) {

            row.push(value.trim());
            value = "";

        } else if ((char === "\n" || char === "\r") && !insideQuotes) {

            if (char === "\r" && nextChar === "\n") {
                i++;
            }

            row.push(value.trim());

            if (row.some(item => item !== "")) {
                rows.push(row);
            }

            row = [];
            value = "";

        } else {

            value += char;

        }

    }

    row.push(value.trim());

    if (row.some(item => item !== "")) {
        rows.push(row);
    }

    const headers = rows[0].map(header => header.trim());

    return rows.slice(1).map(values => {

        const company = {};

        headers.forEach((header, index) => {
            company[header] = (values[index] || "").trim();
        });

        return company;

    });

}


// STEP 5: Populate dropdown filters

function populateFilters() {

    const states = [...new Set(
        companies.map(company => company.state)
    )].filter(Boolean).sort();

    const statuses = [...new Set(
        companies.map(company => company.status)
    )].filter(Boolean).sort();

    states.forEach(state => {

        const option = document.createElement("option");

        option.value = state;
        option.textContent = state;

        stateFilter.appendChild(option);

    });

    statuses.forEach(status => {

        const option = document.createElement("option");

        option.value = status;
        option.textContent = status;

        statusFilter.appendChild(option);

    });

}


// STEP 6: Normalize text

function normalizeText(text) {

    return String(text || "")
        .toLowerCase()
        .replace(/[^a-z0-9]/g, "");

}


// STEP 7: Calculate spelling distance

function levenshteinDistance(a, b) {

    const matrix = [];

    for (let i = 0; i <= b.length; i++) {
        matrix[i] = [i];
    }

    for (let j = 0; j <= a.length; j++) {
        matrix[0][j] = j;
    }

    for (let i = 1; i <= b.length; i++) {

        for (let j = 1; j <= a.length; j++) {

            if (b[i - 1] === a[j - 1]) {

                matrix[i][j] = matrix[i - 1][j - 1];

            } else {

                matrix[i][j] = Math.min(
                    matrix[i - 1][j - 1] + 1,
                    matrix[i][j - 1] + 1,
                    matrix[i - 1][j] + 1
                );

            }

        }

    }

    return matrix[b.length][a.length];

}


// STEP 8: Fuzzy search

function fuzzyMatch(query, text) {

    const searchWord = normalizeText(query);

    const normalizedText = normalizeText(text);

    if (!searchWord || !normalizedText) {
        return false;
    }

    // Exact or partial match

    if (normalizedText.includes(searchWord)) {
        return true;
    }

    // Avoid fuzzy matching very short searches

    if (searchWord.length < 5) {
        return false;
    }

    const words = String(text || "").split(/\s+/);

    return words.some(word => {

        const cleanWord = normalizeText(word);

        if (Math.abs(cleanWord.length - searchWord.length) > 1) {
            return false;
        }

        return levenshteinDistance(searchWord, cleanWord) <= 1;

    });

}


// STEP 9: Search companies
// RELEVANCE-BASED SEARCH RANKING

function getMatchScore(query, company) {

    const search = normalizeText(query);

    const name = normalizeText(company.name);
    const oldName = normalizeText(company.old_name);
    const number = normalizeText(company.company_number);

    if (!search) return 0;

    // Exact company number
    if (number === search) return 110;

    // Exact company name
    if (name === search) return 100;

    // Exact old company name
    if (oldName === search) return 95;

    // Partial company number
    if (number.includes(search)) return 90;

    // Partial current company name
    if (name.includes(search)) return 80;

    // Partial old company name
    if (oldName.includes(search)) return 75;

    // Spelling similarity
    const words = [
        ...String(company.name || "").split(/\s+/),
        ...String(company.old_name || "").split(/\s+/)
    ];

    if (search.length >= 5) {

        const fuzzyFound = words.some(word => {

            const cleanWord = normalizeText(word);

            return cleanWord.length >= 5 &&
                Math.abs(cleanWord.length - search.length) <= 1 &&
                levenshteinDistance(search, cleanWord) <= 1;

        });

        if (fuzzyFound) return 60;

    }

    return -1;
}

function searchCompanies() {

    currentPage = 1;

    const query = searchInput.value.trim().toLowerCase();

    const selectedState = stateFilter.value;
    const selectedStatus = statusFilter.value;

  // Calculate relevance score for every company

filteredCompanies = companies
    .map(company => {

        const score = query === ""
            ? 0
            : getMatchScore(query, company);

        return {
            company: company,
            score: score
        };

    })

    // Remove companies that do not match the search

    .filter(item => {

        const company = item.company;

        const matchesSearch = item.score >= 0;

        const matchesState =
            selectedState === "" ||
            company.state === selectedState;

        const matchesStatus =
            selectedStatus === "" ||
            company.status === selectedStatus;

        return matchesSearch && matchesState && matchesStatus;

    })

    // Highest relevance score first

    .sort((a, b) => b.score - a.score)

// Limit fuzzy-only results to the 5 closest matches

.filter((item, index, array) => {

    if (array[0].score === 60) {
        return index < 5;
    }

    return true;

})

// Keep only company records

.map(item => item.company);

    if (filteredCompanies.length === 0) {

        results.innerHTML = `
            <p>No companies found.</p>
            <p>Try checking the spelling, using an old company name,
            or entering a company number.</p>
        `;

        resultCount.textContent = "0 companies found";

        pagination.style.display = "none";

        return;

    }

    pagination.style.display = "flex";

    displayCurrentPage();

}


// STEP 10: Display current page

function displayCurrentPage() {

    const start = (currentPage - 1) * companiesPerPage;

    const end = start + companiesPerPage;

    const pageCompanies = filteredCompanies.slice(start, end);

    displayCompanies(pageCompanies);

    const totalPages = Math.ceil(
        filteredCompanies.length / companiesPerPage
    );

    pageInfo.textContent =
        `Page ${currentPage} of ${totalPages}`;

    resultCount.textContent =
        `Showing ${filteredCompanies.length} companies`;

    prevBtn.disabled = currentPage === 1;

    nextBtn.disabled = currentPage === totalPages;

}


// STEP 11: Display company cards

function displayCompanies(companyList) {

    results.innerHTML = "";

    companyList.forEach(company => {

        const card = document.createElement("div");
        card.className = "company-card";

        const title = document.createElement("h3");
        title.textContent = company.name;

        const number = document.createElement("p");
        number.textContent =
            "Company Number: " + company.company_number;

        const oldName = document.createElement("p");
        oldName.textContent =
            "Old Name: " + (company.old_name || "Not available");

        const state = document.createElement("p");
        state.textContent = "State: " + company.state;

        const status = document.createElement("p");
        status.textContent = "Status: " + company.status;

        const date = document.createElement("p");
        date.textContent =
            "Incorporated: " + company.incorporated;

        const capital = document.createElement("p");

        const amount = Number(company.paid_up_capital_inr);

        capital.textContent =
            "Paid-up Capital: " +
            (Number.isFinite(amount)
                ? amount.toLocaleString("en-IN", {
                    style: "currency",
                    currency: "INR",
                    maximumFractionDigits: 0
                })
                : "Not available");

        card.appendChild(title);
        card.appendChild(number);
        card.appendChild(oldName);
        card.appendChild(state);
        card.appendChild(status);
        card.appendChild(date);
        card.appendChild(capital);

        results.appendChild(card);

    });

}


// STEP 12: Previous page button

prevBtn.addEventListener("click", function() {

    if (currentPage > 1) {

        currentPage--;

        displayCurrentPage();

    }

});


// STEP 13: Next page button

nextBtn.addEventListener("click", function() {

    const totalPages = Math.ceil(
        filteredCompanies.length / companiesPerPage
    );

    if (currentPage < totalPages) {

        currentPage++;

        displayCurrentPage();

    }

});


// STEP 14: Search and filter event listeners

searchInput.addEventListener("input", searchCompanies);

stateFilter.addEventListener("change", searchCompanies);

statusFilter.addEventListener("change", searchCompanies);


// STEP 15: Start application

loadCompanies();
// Clear Search Button

clearBtn.addEventListener("click", function() {

    searchInput.value = "";

    stateFilter.value = "";
    statusFilter.value = "";

    searchCompanies();

});