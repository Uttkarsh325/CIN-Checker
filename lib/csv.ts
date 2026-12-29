import type { Result } from "./validation";

function quote(value: string) {
  const safe = /^\s*[=+@-]|^[\t\r\n]/.test(value) ? "'" + value : value;
  return '"' + safe.replaceAll('"', '""') + '"';
}

export function toCSV(results: Result[]) {
  const headers = [
    "Original",
    "Normalized",
    "Format",
    "Entity",
    "Listing",
    "State / UT",
    "Year",
    "Company type",
    "Industry code",
    "Registration number",
    "Errors",
  ];
  const rows = results.map((r) => {
    const missing = r.entity === "LLP" ? "Not encoded in LLPIN" : "";
    return [
      r.original,
      r.normalized,
      r.errors.length ? "Invalid" : "Valid",
      r.entity,
      r.listing ?? missing,
      r.state ?? missing,
      r.year ?? missing,
      r.companyType ?? missing,
      r.industry ?? missing,
      r.registration ?? missing,
      r.errors.join(" | "),
    ];
  });
  return [headers, ...rows].map((row) => row.map(quote).join(",")).join("\r\n");
}

export function downloadCSV(results: Result[]) {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(
    new Blob(["\uFEFF", toCSV(results)], { type: "text/csv;charset=utf-8" }),
  );
  link.download = "cin-checker.csv";
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 10000);
}
