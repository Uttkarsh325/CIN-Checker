import test from "node:test";
import assert from "node:assert/strict";
import { validateCIN, validateLLPIN, validateBatch } from "../lib/validation";
import { toCSV } from "../lib/csv";

const cin = "L17110MH1973PLC019786";
test("decodes CIN fields and preserves original text and leading zeros", () => {
  const original = "  " + cin.toLowerCase() + " ";
  assert.deepEqual(validateCIN(original), {
    original,
    normalized: cin,
    errors: [],
    entity: "Company",
    listing: "Listed",
    state: "Maharashtra",
    industry: "17110",
    year: "1973",
    companyType: "Public limited company",
    registration: "019786",
  });
  assert.equal(validateCIN("U72200DL2020PTC123456").listing, "Unlisted");
});
for (const [value, message] of [
  [cin.slice(0, -1), "21 characters"],
  [cin + "0", "21 characters"],
  ["X" + cin.slice(1), "Listing"],
  [cin.replace("17110", "A7110"), "Industry"],
  [cin.replace("MH", "ZZ"), "Union Territory"],
  [cin.replace("PLC", "XYZ"), "company type"],
  [cin.replace("1973", "0000"), "four-digit"],
  [cin.replace("1973", "ABCD"), "four-digit"],
  [cin.replace("1973", String(new Date().getFullYear() + 1)), "future"],
  [cin.slice(0, -1) + "X", "Registration"],
  [cin.replace("MH", "@H"), "Invalid characters"],
]) {
  test("CIN rejects " + value, () =>
    assert.ok(validateCIN(value).errors.some((e) => e.includes(message))),
  );
}
test("reports all bad segments together", () => {
  const result = validateCIN("Z1@110ZZ9999XXX00000X");
  assert.equal(result.errors.length, 7);
  assert.equal(result.state, undefined);
});
test("accepts registry and historical codes", () => {
  for (const state of [
    "PN",
    "TZ",
    "OR",
    "OD",
    "TS",
    "UR",
    "UT",
    "LH",
    "DN",
    "DD",
  ])
    assert.deepEqual(validateCIN(cin.replace("MH", state)).errors, []);
  for (const type of [
    "GOI",
    "SGC",
    "NPL",
    "OPC",
    "PLN",
    "GAT",
    "GAP",
    "ULT",
    "ULL",
    "FTC",
    "FLC",
  ])
    assert.deepEqual(validateCIN(cin.replace("PLC", type)).errors, []);
});
test("LLPIN does not imply CIN details", () => {
  const result = validateLLPIN(" aaa-0123 ");
  assert.deepEqual(result.errors, []);
  assert.equal(result.normalized, "AAA-0123");
  assert.equal(result.year, undefined);
  assert.equal(result.registration, undefined);
});
for (const [value, message] of [
  ["ABC1234", "hyphen"],
  ["ABC-123", "8 characters"],
  ["AB1-1234", "three letters"],
  ["ABC-1A34", "four digits"],
  ["AAA--1234", "single hyphen"],
  ["A@A-1234", "Invalid characters"],
]) {
  test("LLPIN rejects " + value, () =>
    assert.ok(validateLLPIN(value).errors.some((e) => e.includes(message))),
  );
}
test("missing hyphen and short suffix are both flagged", () => {
  const [row] = validateBatch("ABC123");
  assert.equal(row.entity, "LLP");
  assert.equal(row.errors.length, 3);
  assert.equal(row.normalized, "ABC123");
});
test("preserves duplicates in mixed batches and skips empty lines", () => {
  assert.deepEqual(validateBatch(" \n\t"), []);
  const rows = validateBatch(cin + "\r\n\n abc-1234 \n" + cin + "\n???");
  assert.deepEqual(
    rows.map((r) => r.original),
    [cin, " abc-1234 ", cin, "???"],
  );
  assert.deepEqual(
    rows.map((r) => r.entity),
    ["Company", "LLP", "Company", "Unknown"],
  );
});
test("10,000 lines survive validation", () => {
  const rows = validateBatch((cin + "\nabc-1234\n").repeat(5000));
  assert.equal(rows.length, 10000);
  assert.ok(rows.every((r) => !r.errors.length));
});
test("CSV escapes quoted formulas, keeps zeros and labels absent LLP fields", () => {
  const csv = toCSV(validateBatch('=SUM("1",2)\n' + cin + "\nAAA-1234"));
  assert.ok(csv.includes('"\'=SUM(""1"",2)"'));
  assert.ok(csv.includes('"019786"'));
  assert.ok(csv.includes('"Not encoded in LLPIN"'));
});
