# CIN Checker

Source: https://chatgpt.com/s/cx_6b354fae609c8191836799cacff80919

## User

I want to build a web application called **CIN Checker** that allows users to validate and decode Indian Corporate Identity Numbers (CINs) and Limited Liability Partnership Identification Numbers (LLPINs).

I want the application to be simple, functional, visually appealing, and easy to use. Don't unnecessarily complicate the architecture or overengineer the project.

### 1. Tech Stack

Use the following technologies:
- Next.js with TypeScript
- Tailwind CSS for styling
- Lucide React for icons
- Client-side validation and processing

Avoid using a database, backend server, or external API unless absolutely necessary.

### 2. Core Functionality

The user should be able to paste multiple CINs and LLPINs into a textarea, with one identification number per line.

For example:

- L17110MH1973PLC019786
- U72200DL2020PTC123456
- AAA-1234
- ABC123

When the user clicks the "Validate & Decode" button, the application should process each entry individually and display the following information:

- Original identification number
- Validation status (valid or invalid format)
- Entity type (Company or LLP)
- Listing status (Listed or Unlisted)
- State or Union Territory
- Year of incorporation
- Company type
- Industry code
- Registration number
- Specific validation errors, if any

### 3. CIN Validation and Decoding

A CIN contains exactly 21 characters. For example, L17110MH1973PLC019786 can be broken down into:

- L — Listed company
- 17110 — Industry code
- MH — Maharashtra
- 1973 — Year of incorporation
- PLC — Public limited company
- 019786 — Registration number

Validate each segment individually instead of relying entirely on a single regular expression.

The application should detect and display meaningful errors such as:

- CIN must contain exactly 21 characters.
- Listing status must be L or U.
- Industry code must contain five digits.
- Invalid state or Union Territory code.
- Incorporation year cannot be in the future.
- Invalid company type code.
- Registration number must contain six digits.
- Invalid characters found.

If an input has multiple errors, display all relevant errors rather than stopping at the first one.

Create separate mapping objects for Indian state and Union Territory codes and company type codes. Include historical codes where applicable.

Support company types such as public limited, private limited, one-person company, government companies, Section 8 companies, and other officially recognized classifications.

Verify these mappings against reliable MCA references rather than inventing codes or descriptions.

### 4. LLPIN Validation

An LLPIN generally follows the format AAA-1234, consisting of three letters, a hyphen, and four digits.

Validate the structure and provide specific error messages for incorrect formats.

An LLPIN does not directly encode information such as state, incorporation year, or listing status. Display these fields as "Not encoded in LLPIN" or "Not applicable" instead of generating incorrect information.

Clearly distinguish between structural validation and actual company registration verification. A valid CIN or LLPIN format does not necessarily mean that the entity exists in MCA records.

### 5. User Interface

Build a clean, modern, professional interface that looks like a practical corporate utility rather than a generic AI-generated website.

The design should include:

- A minimal header with the application name.
- A short description explaining what the tool does.
- A large textarea with example placeholder values.
- A "Validate & Decode" button.
- A "Clear" button.
- A "Try Sample Data" button.
- Summary cards showing total entries, valid entries, invalid entries, companies, and LLPs.
- A responsive results table.
- Green status indicators for valid formats and red indicators for invalid formats.
- Expandable error details for invalid entries.
- A filter to show all, valid, or invalid entries.
- An option to export results as a CSV file.
- A small informational section explaining how CINs and LLPINs work.

Use a neutral background, subtle borders, consistent spacing, readable typography, and a restrained accent color. Avoid excessive gradients, unnecessary animations, oversized headings, and decorative elements that do not serve a purpose.

Make sure the website works properly on desktop, tablet, and mobile devices.

### 6. Edge Cases

Handle the following cases properly:

- Empty input
- Blank lines between entries
- Leading and trailing spaces
- Lowercase letters
- Duplicate entries
- Incorrect CIN length
- Invalid state codes
- Invalid company type codes
- Future incorporation years
- Missing LLPIN hyphen
- Special characters
- Mixed CIN and LLPIN inputs
- Large batches of identification numbers

Automatically trim whitespace and convert lowercase input to uppercase before validation. Preserve the original input for reference.

Do not silently remove duplicate entries or modify invalid identification numbers.

### 7. Code Quality

I want the code to be clean, readable, and maintainable.

- Separate validation logic from UI components.
- Create reusable components wherever appropriate.
- Use proper TypeScript interfaces and types.
- Use meaningful variable and function names.
- Avoid unnecessary dependencies and abstractions.
- Avoid excessive comments that explain obvious code.
- Keep the folder structure simple and organized.
- Ensure there are no TypeScript, ESLint, or build errors.
- Use accessible labels, keyboard navigation, and appropriate color contrast.

Write the code in a straightforward way that a developer can easily understand, explain, and modify later.

### 8. Testing

Write unit tests for the CIN and LLPIN validation functions.

Include test cases for valid formats, invalid lengths, incorrect state codes, unknown company types, invalid years, missing hyphens, lowercase inputs, and inputs containing multiple errors.

Make sure validation results are accurate and consistent.

### 9. Documentation

Create a professional README.md containing:

- Project overview
- Features
- Tech stack
- Installation instructions
- Steps to run the application locally
- Folder structure
- Explanation of the validation logic
- References for CIN and LLPIN formats
- Known limitations
- Steps to deploy on Vercel

Mention that the application performs format validation and decoding, not official MCA registration verification.

### 10. Final Requirements

Build the complete working project, not just a UI prototype. Every button, filter, validation feature, and CSV export should work correctly.

Start by planning the folder structure, then implement the validation logic, build the UI, and finally test the application.

Keep the project lightweight, professional, and suitable for submission as a technical internship assignment.

If you have access to a terminal, run the tests, linting, and production build, and fix any errors before completing the project. Do not claim that something has been tested unless you have actually tested it.

---

## ChatGPT

**CIN Checker is complete** and ready for submission.

Download the complete project (.zip) · View README

The application includes batch CIN and LLPIN validation, detailed decoding, expandable errors, summary cards, filters, CSV export and a responsive interface. All processing happens locally in the browser.

### Verification

| Check | Result |
| --- | --- |
| Unit tests | 25/25 passed |
| TypeScript | Passed |
| ESLint | Passed |
| Production build | Passed |
| Desktop, tablet and mobile testing | Passed |
| 10,000-entry batch | Passed |

### Run locally

```bash
npm ci
npm run dev
```

Open http://localhost:3000.

**Mapping limitation:** Direct access to the MCA website was blocked. I cross-checked codes against historical MCA data extracts and additional company datasets. The README documents these sources and their limitations.

The application validates identification formats and decodes available information. It does not verify official MCA registration.

---

*Export note: This is a Markdown transcript of the visible user and assistant messages in the shared conversation. Original attachment labels are retained as plain text; the project ZIP and README files themselves are not included.*
