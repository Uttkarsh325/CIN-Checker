"use client";

import { useRef, useState } from "react";
import {
  Building2,
  Check,
  Eraser,
  FlaskConical,
  List,
  ScanLine,
  ShieldCheck,
} from "lucide-react";
import { Guide, Help } from "../components/Guide";
import Results from "../components/Results";
import { validateBatch, type Result } from "../lib/validation";

const examples =
  "L17110MH1973PLC019786\nU72200DL2020PTC123456\nAAA-1234\nABC123";

export default function Home() {
  const [input, setInput] = useState("");
  const [rows, setRows] = useState<Result[]>([]);
  const [empty, setEmpty] = useState(false);
  const editor = useRef<HTMLTextAreaElement>(null);
  const gutter = useRef<HTMLDivElement>(null);
  const lines = input.split("\n");
  const count = lines.filter((s) => s.trim()).length;
  function edit(value: string) {
    setInput(value);
    setRows([]);
    setEmpty(false);
  }
  function validate() {
    if (!count) {
      setEmpty(true);
      editor.current?.focus();
      return;
    }
    setRows(validateBatch(input));
    if (window.innerWidth < 900)
      requestAnimationFrame(() =>
        document.getElementById("summary")?.scrollIntoView(),
      );
  }

  return (
    <>
      <header className="bg-white border-b border-slate-200">
        <div className="wrap flex h-[72px] items-center justify-between">
          <div className="flex items-center gap-3 text-[21px] font-bold tracking-[-.04em] text-slate-900">
            <span className="relative grid size-10 place-items-center rounded-[11px] bg-teal-700 text-white">
              <Building2 size={24} />
              <Check
                className="absolute bottom-1 right-0.5 rounded-full bg-teal-700"
                size={16}
                strokeWidth={3}
              />
            </span>
            CIN Checker
          </div>
          <div className="flex items-center gap-6 text-sm font-medium">
            <span className="hidden sm:flex items-center gap-2 border-r pr-6 border-slate-200">
              <ShieldCheck size={18} className="text-teal-700" />
              Processed locally
            </span>
            <Help />
          </div>
        </div>
      </header>
      <main className="wrap pt-8 sm:pt-10 pb-12">
        <h1 className="text-[clamp(26px,3vw,34px)] leading-tight font-bold tracking-[-.04em] text-slate-900">
          CIN &amp; LLPIN Validator
        </h1>
        <p className="mt-2 mb-7 text-[15px] sm:text-base">
          Check the format of Indian company and LLP identifiers and decode CIN
          details.
        </p>
        <div className="grid min-[900px]:grid-cols-[1.85fr_1fr] gap-5">
          <section className="panel p-4 sm:p-6 flex flex-col">
            <div className="flex flex-wrap gap-2 items-center justify-between">
              <label htmlFor="ids" className="flex items-center gap-2.5">
                <List size={21} className="text-teal-700" />
                Identification numbers
              </label>
              <button
                className="link text-sm font-semibold flex items-center gap-1.5"
                onClick={() => {
                  edit(examples);
                  editor.current?.focus();
                }}
              >
                <FlaskConical size={16} />
                Try Sample Data
              </button>
            </div>
            <p className="text-sm mt-1.5 mb-4" id="hint">
              Enter one CIN or LLPIN per line.
            </p>
            <div className="flex grow rounded-lg border border-slate-300 overflow-hidden focus-within:ring-2 focus-within:ring-teal-600 font-mono text-[14px] sm:text-[15px] leading-7">
              <div
                ref={gutter}
                aria-hidden="true"
                className="bg-slate-50 text-center text-slate-500 border-r border-slate-200 min-w-10 px-1 h-[190px] overflow-hidden py-3 whitespace-pre"
              >
                {Array.from(
                  { length: Math.max(lines.length, input ? 1 : 4) },
                  (_, i) => i + 1,
                ).join("\n")}
              </div>
              <textarea
                id="ids"
                ref={editor}
                value={input}
                aria-describedby="hint"
                aria-invalid={empty}
                onScroll={(e) => {
                  if (gutter.current)
                    gutter.current.scrollTop = e.currentTarget.scrollTop;
                }}
                onChange={(e) => edit(e.target.value)}
                wrap="off"
                spellCheck={false}
                autoCapitalize="characters"
                autoCorrect="off"
                placeholder={examples}
                className="resize-none flex-1 min-w-0 px-3.5 py-3 h-[190px] outline-none placeholder:text-slate-500"
              />
            </div>
            {empty && (
              <p role="alert" className="mt-2 text-sm text-red-700">
                Enter at least one CIN or LLPIN.
              </p>
            )}
            <div className="flex flex-wrap items-center gap-3 mt-5">
              <button className="btn primary" onClick={validate}>
                <ScanLine size={18} />
                Validate &amp; Decode
              </button>
              <button
                className="btn"
                onClick={() => {
                  edit("");
                  editor.current?.focus();
                }}
              >
                <Eraser size={16} />
                Clear
              </button>
              <span className="ml-auto text-sm">
                {count} {count === 1 ? "entry" : "entries"}
              </span>
            </div>
          </section>
          <Guide />
        </div>
        <Results key={rows.length ? "checked" : "empty"} rows={rows} />
      </main>
    </>
  );
}
