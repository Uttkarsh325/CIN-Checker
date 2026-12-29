import { BookOpen, CircleHelp, X } from "lucide-react";
import { useRef } from "react";

export function Help() {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        className="link flex items-center gap-2"
        onClick={() => dialog.current?.showModal()}
      >
        <CircleHelp size={17} />
        How it works
      </button>
      <dialog
        aria-labelledby="help"
        ref={dialog}
        className="m-auto w-[min(92%,490px)] rounded-2xl p-6 text-sm leading-6 text-slate-700 backdrop:bg-slate-950/35"
      >
        <div className="flex items-center justify-between mb-4">
          <h2 id="help">How it works</h2>
          <button aria-label="Close" onClick={() => dialog.current?.close()}>
            <X />
          </button>
        </div>
        Paste one ID per line, then select Validate &amp; Decode. Blank lines
        are skipped and duplicates stay in order. Case and surrounding spaces
        are ignored for validation.
        <h3 className="mt-4 mb-2 font-semibold">
          Corporate Identity Number (CIN)
        </h3>
        <dl className="grid grid-cols-[6rem_1fr] gap-y-1">
          {[
            ["L", "Listed (U means unlisted)"],
            ["17110", "Industry code"],
            ["MH", "Maharashtra"],
            ["1973", "Year of incorporation"],
            ["PLC", "Public limited company"],
            ["019786", "Registration number"],
          ].map(([key, value]) => (
            <div key={key} className="contents">
              <dt className="font-mono text-teal-800">{key}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4">
          A Limited Liability Partnership Identification Number (LLPIN) has
          three letters, a hyphen and four digits. Its letters and digits do not
          encode company details.
        </p>
        <p className="mt-4">
          A valid format does not confirm registration. Check entity records on
          the{" "}
          <a
            className="underline text-teal-800"
            href="https://www.mca.gov.in/"
            target="_blank"
            rel="noreferrer"
          >
            MCA portal
          </a>
          .
        </p>
      </dialog>
    </>
  );
}

export function Guide() {
  return (
    <aside className="guide relative overflow-hidden rounded-2xl border border-[#c2e5de] bg-[#edf9f6] p-6 pb-32">
      <h2 className="flex items-center gap-2.5 text-teal-950">
        <BookOpen size={20} className="text-teal-700" />
        Format guide
      </h2>
      <div className="mt-5 flex flex-wrap items-center gap-x-2 text-sm">
        <strong>CIN</strong>
        <span>·</span>21 characters
      </div>
      <div
        aria-label="L17110MH1973PLC019786"
        className="mt-2 flex gap-1 font-mono text-[clamp(12px,1.18vw,15px)] font-semibold text-teal-900"
      >
        {["L", "17110", "MH", "1973", "PLC", "019786"].map((s) => (
          <span className="rounded bg-[#d2f0e8] px-[.35em] py-1" key={s}>
            {s}
          </span>
        ))}
      </div>
      <div className="mt-4 flex items-center gap-2 text-sm">
        <strong>LLPIN</strong>
        <span>·</span>8 characters
      </div>
      <code className="mt-2 inline-block rounded bg-[#d2f0e8] px-2 py-1 text-sm font-semibold text-teal-900">
        AAA-1234
      </code>
    </aside>
  );
}
