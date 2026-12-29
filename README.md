# CIN Checker

CIN Checker validates Indian Corporate Identity Numbers (CINs) and Limited Liability Partnership Identification Numbers (LLPINs) in the browser. It extracts company details from well-formed CINs. **A valid format does not establish that an entity exists or is registered with the Ministry of Corporate Affairs (MCA).** Use the [MCA portal](https://www.mca.gov.in/) for official records.

## Features

- Paste one number per line or select **Try Sample Data**. Select **Validate & Decode** to check the batch.
- See totals for valid and invalid formats, companies and LLPs. Expand an **Invalid** badge to read all detected issues.
- Switch between **All**, **Valid** and **Invalid**. **Export CSV** downloads every row matching the filter, across all pages.
- Review the segment guide in **How it works**. Results use a table on larger screens and stacked fields on phones.
- Editing the input clears stale results. **Clear** resets the batch. No identifier is sent to a server or stored between visits.

## Development

Built with Next.js App Router, React, strict TypeScript, Tailwind CSS and Lucide React. Inter is bundled locally via Fontsource. The page is statically generated. There are no API routes, database, credentials or environment variables.

Use Node.js 22 or 24 LTS with npm. From the project directory run

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). For a local production run, stop the development server and run `npm run build` followed by `npm start`.

| Command | Purpose |
| --- | --- |
| `npm test` | Run Node's test runner with tsx, including the 10,000-entry batch and CSV cases |
| `npm run lint` | Check Next.js and TypeScript rules with ESLint |
| `npm run typecheck` | Check TypeScript without emitting files |
| `npm run build` | Build the production site |

## Project layout

```text
app/
  layout.tsx           Metadata and document shell
  page.tsx             Input, actions and batch state
  globals.css          Tailwind and responsive styles
components/
  Guide.tsx            Format reference and help dialog
  Results.tsx          Summary, filters, pagination and results
lib/
  codes.ts             State, territory and company type tables
  validation.ts        Normalization, classification and parsing
  csv.ts               CSV serialization and browser download
public/skyline.svg     Vector illustration
tests/
  validation.test.ts   Validator, batch and CSV tests
```

## How validation works

Blank lines are skipped. Every other line keeps its original text, position relative to other entries and duplicates. A working copy is trimmed and ASCII letters are uppercased. No punctuation is removed or inserted.

For example, the CIN `L17110MH1973PLC019786` has six fixed fields.

| Positions | Example | Check |
| --- | --- | --- |
| 1 | L | L means listed, U means unlisted |
| 2–6 | 17110 | Five industry digits |
| 7–8 | MH | Recognized state or territory code, here Maharashtra |
| 9–12 | 1973 | Four-digit year without a leading zero, through the device's current year |
| 13–15 | PLC | Recognized company type, here public limited |
| 16–21 | 019786 | Six registration digits, retained as text |

The validator checks total length and permitted characters separately from every field. It returns all problems together. It withholds decoded fields when a CIN fails because an inserted or missing character may shift later fields.

An LLPIN such as `AAA-1234` requires three letters, one hyphen and four digits. The suffix alone is not treated as a company registration number. Company fields display **Not encoded in LLPIN**.

## References and mapping scope

- [MCA Company Master Data on India's Open Government Data portal](https://www.data.gov.in/catalog/company-master-data) identifies the publishing ministry and the company fields.
- [Historical Company Master Data extract](https://www.kaggle.com/datasets/rowhitswami/all-indian-companies-registration-data-1900-2019) mirrors the ministry's open data. CIN segments were compared with registered state, company class, category and subcategory. Names also helped identify Nidhi records (PLN).
- [MCA21 company sample](https://www.kaggle.com/datasets/adizz321/india-registered-companies-mca21) and [India Companies directory](https://www.kaggle.com/datasets/companiesdirectory/india-companies-official) provide secondary cross-checks for additional prefixes and state variants.
- [Startup India profiles and schema](https://www.kaggle.com/datasets/yasshjoshi/startup-india-2026) provide examples of the hyphenated LLPIN format. For official entity searches use the MCA portal's Master Data service.

The tables reflect codes observed in records. They are not an exhaustive official codebook. Examples include PN for Maharashtra, TZ for Tamil Nadu, LH for Ladakh, OR/OD for Odisha, TG/TS for Telangana and UR/UT for Uttarakhand. DD and DN retain their historical territory names. Company types include government, foreign subsidiary, one-person, unlimited, guarantee and non-profit companies. NPL covers non-profits including former Section 25 companies. No source dataset ships with the app.

## Limitations

- New, rare or ambiguous historical codes can be rejected. A code's usual meaning cannot confirm an entity's legal status, government ownership, Section 8 licence or current listing. The checker does not verify industry codes against a specific NIC edition.
- For invalid lines, the entity column is a best-effort classification based on length, prefixes and hyphens. Unrecognizable entries count as invalid and may be shown as Unknown. Company and LLP totals include recognizable invalid attempts.
- Pagination limits rendering to 25 rows. Input, results and CSV generation still use browser memory.
- CSV output quotes fields and prefixes potential spreadsheet formulas with an apostrophe. Import identifier and numeric code columns as text to retain leading zeros in spreadsheet applications.

## Deploy on Vercel

1. Push the project to a Git repository you control.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Select the directory containing `package.json` as the root. Keep the Next.js preset and default build and output settings.
4. Select **Deploy**. On the generated URL, try the sample batch. Expect four entries, three valid formats and one invalid format. Check the Invalid filter and CSV download.
