import { useState, Fragment } from "react";
import {
  Layers,
  Building2,
  Users,
  CircleCheck,
  CircleX,
  Download,
  ChevronDown,
  ClipboardList,
  Info,
} from "lucide-react";
import { downloadCSV } from "../lib/csv";
import type { Result } from "../lib/validation";

function Summary({ rows }: { rows: Result[] }) {
  const valid = rows.filter((r) => !r.errors.length).length;
  const cards = [
    {
      name: "Total entries",
      value: rows.length,
      icon: Layers,
      color: "bg-blue-50 text-blue-600",
    },
    {
      name: "Valid",
      value: valid,
      icon: CircleCheck,
      color: "bg-emerald-50 text-emerald-700",
    },
    {
      name: "Invalid",
      value: rows.length - valid,
      icon: CircleX,
      color: "bg-red-50 text-red-600",
    },
    {
      name: "Companies",
      value: rows.filter((r) => r.entity === "Company").length,
      icon: Building2,
      color: "bg-violet-50 text-violet-600",
    },
    {
      name: "LLPs",
      value: rows.filter((r) => r.entity === "LLP").length,
      icon: Users,
      color: "bg-teal-50 text-teal-700",
    },
  ];
  return (
    <div
      aria-live="polite"
      id="summary"
      className="scroll-mt-5 my-6 grid grid-cols-2 sm:grid-cols-5 gap-3 lg:gap-4"
    >
      {cards.map(({ name, value, icon: Icon, color }) => (
        <div
          key={name}
          className="panel flex items-center gap-3 p-4 lg:p-5 first:max-sm:col-span-2 sm:max-lg:flex-col sm:max-lg:items-start"
        >
          <span
            className={
              "grid size-10 shrink-0 place-items-center rounded-[11px] " + color
            }
          >
            <Icon size={21} />
          </span>
          <div>
            <div className="text-sm font-medium">{name}</div>
            <div className="mt-0.5 text-2xl font-semibold text-slate-900 leading-7">
              {value}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

const pageSize = 25;
const columns = [
  "Identification number",
  "Status",
  "Entity",
  "Listing",
  "State / UT",
  "Year",
  "Company type",
  "Industry",
  "Reg. no.",
];
export default function Results({ rows }: { rows: Result[] }) {
  const [filter, setFilter] = useState("All");
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState<Set<Result>>(new Set());
  const filtered = rows.filter(
    (r) => filter === "All" || (filter === "Valid") === !r.errors.length,
  );
  const start = page * pageSize;
  const slice = filtered.slice(start, start + pageSize);
  function toggle(row: Result) {
    const next = new Set(open);
    if (next.has(row)) next.delete(row);
    else next.add(row);
    setOpen(next);
  }
  return (
    <>
      <Summary rows={rows} />
      <section className="panel overflow-hidden" aria-label="Results">
        <div className="flex flex-wrap items-center justify-between gap-3 p-4 sm:px-6 sm:py-5">
          <h2 className="mr-auto max-sm:w-full">Results</h2>
          <div className="flex rounded-lg p-1 bg-slate-100 gap-0.5">
            {["All", "Valid", "Invalid"].map((f) => (
              <button
                key={f}
                aria-pressed={filter === f}
                onClick={() => {
                  setFilter(f);
                  setPage(0);
                }}
                className="rounded-md py-1.5 px-2 sm:px-4 font-medium text-[13px] aria-pressed:bg-white aria-pressed:text-teal-800 aria-pressed:shadow-sm hover:text-teal-800"
              >
                {f}
              </button>
            ))}
          </div>
          <button
            className="btn export"
            disabled={!filtered.length}
            onClick={() => downloadCSV(filtered)}
          >
            <Download size={16} />
            Export CSV
          </button>
        </div>
        <div
          className="overflow-auto"
          role="region"
          aria-label="Decoded entries"
          tabIndex={0}
        >
          <table className="responsive w-full whitespace-nowrap text-left text-[13px]">
            <thead className="bg-slate-50">
              <tr>
                {columns.map((t) => (
                  <th key={t}>{t}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {slice.map((r, i) => {
                const invalid = r.errors.length > 0;
                return (
                  <Fragment key={start + i}>
                    <tr>
                      <td className="identifier">
                        <code className="block whitespace-pre-wrap break-all max-w-[260px] min-w-[172px] text-slate-900">
                          {r.original}
                        </code>
                        {r.original !== r.normalized && (
                          <code className="block max-w-[260px] whitespace-pre-wrap break-all text-xs">
                            {r.normalized}
                          </code>
                        )}
                      </td>
                      <td className="status">
                        {invalid ? (
                          <button
                            aria-expanded={open.has(r)}
                            aria-label={
                              "Invalid format, show errors for " + r.original
                            }
                            className="badge bg-red-50 text-red-700"
                            onClick={() => toggle(r)}
                          >
                            <CircleX size={14} />
                            Invalid
                            <ChevronDown
                              size={14}
                              className={open.has(r) ? "rotate-180" : ""}
                            />
                          </button>
                        ) : (
                          <span className="badge bg-emerald-50 text-emerald-800">
                            <CircleCheck size={14} />
                            Valid
                          </span>
                        )}
                      </td>
                      <td data-title="Entity">{r.entity}</td>
                      {r.entity === "LLP" ? (
                        <td data-title="CIN details" colSpan={6}>
                          Not encoded in LLPIN
                        </td>
                      ) : (
                        [
                          r.listing,
                          r.state,
                          r.year,
                          r.companyType,
                          r.industry,
                          r.registration,
                        ].map((field, j) => (
                          <td data-title={columns[j + 3]} key={j}>
                            {field ?? "—"}
                          </td>
                        ))
                      )}
                    </tr>
                    {open.has(r) && (
                      <tr className="errors">
                        <td colSpan={9} className="bg-red-50 text-red-900">
                          <ul className="list-disc pl-5 whitespace-normal max-w-[min(75vw,620px)] leading-6">
                            {r.errors.map((error) => (
                              <li key={error}>{error}</li>
                            ))}
                          </ul>
                        </td>
                      </tr>
                    )}
                  </Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
        {!slice.length && (
          <div className="flex flex-col items-center gap-2 py-9 text-sm border-t border-slate-200">
            <ClipboardList className="text-slate-400" size={30} />
            {rows.length
              ? "No matching entries."
              : "Validate numbers to see your results here."}
          </div>
        )}
        {filtered.length > pageSize && (
          <div className="flex flex-wrap gap-2 items-center justify-end p-3 text-sm">
            {start + 1}–{start + slice.length} of {filtered.length}
            <button
              className="btn"
              disabled={!page}
              onClick={() => setPage(page - 1)}
            >
              Previous
            </button>
            <button
              className="btn"
              disabled={start + pageSize >= filtered.length}
              onClick={() => setPage(page + 1)}
            >
              Next
            </button>
          </div>
        )}
      </section>
      <p className="flex items-start justify-center gap-2 mt-5 text-[13px]">
        <Info size={16} className="shrink-0 mt-0.5" />
        Format validation only. A valid format does not confirm registration
        with the MCA.
      </p>
    </>
  );
}
