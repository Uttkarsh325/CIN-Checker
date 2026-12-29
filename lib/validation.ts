import { companyTypes, states } from "./codes";

export interface Result {
  original: string;
  normalized: string;
  entity: "Company" | "LLP" | "Unknown";
  errors: string[];
  listing?: "Listed" | "Unlisted";
  state?: string;
  year?: string;
  companyType?: string;
  industry?: string;
  registration?: string;
}

function normalize(raw: string) {
  // Only ASCII letters are allowed. Unicode case folding can change the length.
  return raw.trim().replace(/[a-z]/g, (letter) => letter.toUpperCase());
}

export function validateCIN(original: string): Result {
  const id = normalize(original);
  const errors: string[] = [];
  const result: Result = {
    original,
    normalized: id,
    errors,
    entity: "Company",
  };
  if (id.length !== 21) errors.push("CIN must contain exactly 21 characters.");
  if (/[^A-Z0-9]/.test(id))
    errors.push("Invalid characters found. Use only A–Z and 0–9.");

  const industry = id.slice(1, 6);
  const state = states[id.slice(6, 8)];
  const year = id.slice(8, 12);
  const companyType = companyTypes[id.slice(12, 15)];
  const registration = id.slice(15);

  if (id[0] !== "L" && id[0] !== "U")
    errors.push("Listing status must be L or U.");
  if (!/^\d{5}$/.test(industry))
    errors.push("Industry code must contain five digits.");
  if (!state) errors.push("Invalid state or Union Territory code.");
  if (!/^[1-9]\d{3}$/.test(year))
    errors.push("Incorporation year must be a four-digit year.");
  else if (Number(year) > new Date().getFullYear())
    errors.push("Incorporation year cannot be in the future.");
  if (!companyType) errors.push("Invalid company type code.");
  if (!/^\d{6}$/.test(registration))
    errors.push("Registration number must contain six digits.");

  if (errors.length) return result;
  return {
    ...result,
    listing: id[0] === "L" ? "Listed" : "Unlisted",
    industry,
    state,
    year,
    companyType,
    registration,
  };
}

export function validateLLPIN(original: string): Result {
  const id = normalize(original);
  const errors: string[] = [];
  if (id.length !== 8) errors.push("LLPIN must contain exactly 8 characters.");
  if (/[^A-Z0-9-]/.test(id))
    errors.push(
      "Invalid characters found. Use only letters, digits and a hyphen.",
    );
  const separator = id.indexOf("-");
  if (separator !== 3 || separator !== id.lastIndexOf("-"))
    errors.push(
      "LLPIN must have a single hyphen after the first three letters.",
    );
  const prefix = id.slice(0, separator < 0 ? 3 : separator);
  const suffix = id.slice(separator < 0 ? 3 : separator + 1);
  if (!/^[A-Z]{3}$/.test(prefix))
    errors.push("LLPIN must start with three letters.");
  if (!/^\d{4}$/.test(suffix)) errors.push("LLPIN must end with four digits.");
  return { original, normalized: id, entity: "LLP", errors };
}

export function validateBatch(input: string): Result[] {
  return input
    .split(/\r\n?|\n/)
    .filter((line) => line.trim())
    .map((original) => {
      const id = normalize(original);
      if (id.length >= 15 || (/^[LU]\d/.test(id) && !id.includes("-")))
        return validateCIN(original);
      if (id.includes("-") || /^[A-Z]{3}/.test(id) || id.length === 8)
        return validateLLPIN(original);
      if (/^[A-Z]\d{5}/.test(id)) return validateCIN(original);
      return {
        original,
        normalized: id,
        entity: "Unknown",
        errors: [
          "Expected a 21-character CIN or an LLPIN in AAA-1234 format.",
          ...(/[^A-Z0-9-]/.test(id) ? ["Invalid characters found."] : []),
        ],
      };
    });
}
