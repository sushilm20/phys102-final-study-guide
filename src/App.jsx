import { useEffect, useMemo, useRef, useState } from "react";
import MathTex from "./Math";
import {
  EXAM_INTEL,
  CHECKLIST,
  SCOPE_INTRO,
  SCOPE_MAP,
  SCOPE_NOTES,
  FILES,
  HOW_TO_USE,
  ONE_SKILL,
  CHAPTERS,
  CUMULATIVE_INTRO,
  CUMULATIVE,
  FORMULA_SHEET,
  TACTICS,
  STILL_OPEN,
  FOOTER_NOTE,
} from "./data";

const CHECK_KEY = "phys102-checklist-v1";
const THEME_KEY = "phys102-theme-v1";

const ANIMALS=["Fox","Owl","Panda","Koala","Otter","Lynx","Heron","Mole","Crane","Wren","Bison","Gecko"];
function anonName(){let n=localStorage.getItem("phys102-anonName");if(!n){n="Anonymous "+ANIMALS[Math.floor(Math.random()*ANIMALS.length)];localStorage.setItem("phys102-anonName",n);}return n;}
function useChecklist(me) {
  const total = useMemo(() => CHECKLIST.reduce((n, g) => n + g.items.length, 0), []);
  const [checked, setChecked] = useState(() => {
    try {
      const raw = localStorage.getItem(CHECK_KEY);
      if (raw) {
        const arr = JSON.parse(raw);
        if (Array.isArray(arr) && arr.length === total) return arr;
      }
    } catch {
      /* ignore */
    }
    return Array(total).fill(false);
  });
  useEffect(() => {
    try {
      localStorage.setItem(me ? CHECK_KEY + ":" + me.login : CHECK_KEY, JSON.stringify(checked));
    } catch {
      /* ignore */
    }
    if (me) fetch("/api/progress",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({progress:{checked}})}).catch(()=>{});
  }, [checked, me]);
  useEffect(() => {
    if (!me) return;
    try {
      const raw = localStorage.getItem(CHECK_KEY + ":" + me.login);
      if (raw) { const arr = JSON.parse(raw); if (Array.isArray(arr) && arr.length === total) setChecked((c)=>c.map((v,i)=>v||arr[i])); }
    } catch { /* ignore */ }
    fetch("/api/progress").then(r=>r.json()).then(d=>{const arr=d.progress?.checked;if(Array.isArray(arr)&&arr.length===total)setChecked((c)=>c.map((v,i)=>v||arr[i]));}).catch(()=>{});
  }, [me, total]);
  const toggle = (i) => setChecked((c) => c.map((v, j) => (j === i ? !v : v)));
  const done = checked.filter(Boolean).length;
  return { checked, toggle, done, total, reset: () => setChecked(Array(total).fill(false)) };
}

function useTheme() {
  const [dark, setDark] = useState(() => {
    try {
      return localStorage.getItem(THEME_KEY) === "dark";
    } catch {
      return false;
    }
  });
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    try {
      localStorage.setItem(THEME_KEY, dark ? "dark" : "light");
    } catch {
      /* ignore */
    }
  }, [dark]);
  return { dark, toggle: () => setDark((d) => !d) };
}

function SectionHead({ kicker, title, id }) {
  return (
    <div id={id} className="mb-5 scroll-mt-24">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-sagedeep dark:text-sagelight">
        {kicker}
      </p>
      <h2 className="font-display text-3xl font-semibold leading-tight text-ink dark:text-parch sm:text-4xl">
        {title}
      </h2>
    </div>
  );
}

function PracticeItem({ q, a, note, index }) {
  const [show, setShow] = useState(false);
  return (
    <li className="rounded-xl border border-sandline bg-paper p-4 dark:border-coalline dark:bg-coalsurf">
      <p className="text-[15px] leading-relaxed">
        <span className="mr-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-sagesoft text-xs font-bold text-sagedeep dark:bg-sagedark dark:text-sagepale">
          {index + 1}
        </span>
        <MathTex text={q} />
      </p>
      <button
        onClick={() => setShow((s) => !s)}
        className="mt-3 rounded-full border border-sage px-3 py-1 text-xs font-semibold text-sagedeep transition hover:bg-sagesoft dark:border-sagelight dark:text-sagelight dark:hover:bg-sagedark"
      >
        {show ? "Hide answer" : "Show answer"}
      </button>
      {show && (
        <div className="mt-3 rounded-lg bg-sagesoft px-3 py-2 text-[15px] leading-relaxed dark:bg-sagedark">
          <span className="font-semibold text-sagedeep dark:text-sagepale">Answer: </span>
          <MathTex text={a} />
          {note && (
            <span className="ml-1 text-muted dark:text-ash">
              <MathTex text={note} />
            </span>
          )}
        </div>
      )}
    </li>
  );
}

function ChapterSection({ ch }) {
  return (
    <section
      id={ch.id}
      className="scroll-mt-24 rounded-2xl border border-sandline bg-paper p-5 shadow-sm dark:border-coalline dark:bg-coalsurf sm:p-7"
    >
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-sagedeep dark:text-sagelight">
        {ch.num}
      </p>
      <h3 className="font-display text-2xl font-semibold leading-snug text-ink dark:text-parch sm:text-3xl">
        {ch.title}
      </h3>

      <div className="mt-4 rounded-xl bg-sagesoft px-4 py-3 dark:bg-sagedark">
        <p className="text-sm font-bold uppercase tracking-wide text-sagedeep dark:text-sagepale">
          Big idea
        </p>
        <p className="mt-1 text-[15px] leading-relaxed">
          <MathTex text={ch.bigIdea} />
        </p>
      </div>

      {ch.scopeNote && (
        <div className="mt-4 rounded-xl border-l-4 border-brick bg-bricksoft px-4 py-3 dark:bg-brickdark">
          <p className="text-[15px] leading-relaxed text-ink dark:text-parch">
            <MathTex text={ch.scopeNote} />
          </p>
        </div>
      )}

      <h4 className="mt-6 text-sm font-bold uppercase tracking-wide text-muted dark:text-ash">
        Concepts + formulas
      </h4>
      <ul className="mt-2 space-y-2">
        {ch.concepts.map((c, i) => (
          <li key={i} className="flex gap-2 text-[15px] leading-relaxed">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage dark:bg-sagelight" />
            <span>
              {c.label && (
                <span className="font-semibold text-ink dark:text-parch">
                  <MathTex text={c.label + ":"} />{" "}
                </span>
              )}
              <MathTex text={c.text} />
            </span>
          </li>
        ))}
      </ul>

      {ch.table && (
        <div className="mt-5 overflow-x-auto rounded-xl border border-sandline dark:border-coalline">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-sand dark:bg-coalsurf2">
                {ch.table.headers.map((h, i) => (
                  <th key={i} className="px-3 py-2 font-semibold text-ink dark:text-parch">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ch.table.rows.map((row, i) => (
                <tr key={i} className="border-t border-sandline dark:border-coalline">
                  {row.map((cell, j) => (
                    <td key={j} className="px-3 py-2 align-top">
                      <MathTex text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {ch.examples.map((ex, i) => (
        <div
          key={i}
          className="mt-5 rounded-xl border border-sandline bg-cream p-4 dark:border-coalline dark:bg-coal"
        >
          <p className="font-display text-lg font-semibold text-ink dark:text-parch">{ex.title}</p>
          <p className="mt-1 text-[15px] leading-relaxed">
            <MathTex text={ex.problem} />
          </p>
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-[15px] leading-relaxed">
            {ex.steps.map((s, j) => (
              <li key={j}>
                <MathTex text={s} />
              </li>
            ))}
          </ol>
        </div>
      ))}

      <div className="mt-5 rounded-xl border-l-4 border-brick bg-bricksoft px-4 py-3 dark:bg-brickdark">
        <p className="text-sm font-bold uppercase tracking-wide text-brick dark:text-bricklight">
          Traps
        </p>
        <ul className="mt-1 space-y-1 text-[15px] leading-relaxed">
          {ch.traps.map((t, i) => (
            <li key={i}>
              <MathTex text={t} />
            </li>
          ))}
        </ul>
      </div>

      {ch.weakNote && (
        <p className="mt-4 inline-block rounded-full bg-ambersoft px-3 py-1 text-xs font-bold text-amberink dark:bg-ambersoftdark dark:text-amberdark">
          ⚠ {ch.weakNote}
        </p>
      )}

      <h4 className="mt-6 text-sm font-bold uppercase tracking-wide text-muted dark:text-ash">
        Practice — {ch.num}
      </h4>
      <ol className="mt-2 space-y-3">
        {ch.practice.map((p, i) => (
          <PracticeItem key={i} index={i} q={p.q} a={p.a} note={p.note} />
        ))}
      </ol>

      <p className="mt-5 border-t border-sandline pt-3 text-xs leading-relaxed text-muted dark:border-coalline dark:text-ash">
        Lecture PDFs: 20 lecture PDFs (L1–L28) in Canvas Files — see “Files and practice
        material”. No course videos exist.
      </p>
    </section>
  );
}

export default function App() {
  const [me, setMe] = useState(null);
  const [presence, setPresence] = useState([]);
  useEffect(()=>{fetch("/api/me").then(r=>r.json()).then(d=>setMe(d.user)).catch(()=>{});},[]);
  const displayName = me ? (me.name || me.login) : anonName();
  const idRef = useRef(localStorage.getItem("phys102-presenceId") || Math.random().toString(36).slice(2));
  useEffect(()=>{localStorage.setItem("phys102-presenceId",idRef.current);let stop=false;
    async function beat(){try{const r=await fetch("/api/presence",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:idRef.current,name:displayName,avatar:me?.avatar||null,login:me?.login||null})});
    const d=await r.json();if(!stop)setPresence(d.people||[]);}catch{}}
    beat();const t=setInterval(beat,5000);return()=>{stop=true;clearInterval(t);};},[displayName,me]);
  const { checked, toggle, done, total, reset } = useChecklist(me);
  const { dark, toggle: toggleTheme } = useTheme();
  const pct = Math.round((done / total) * 100);
  let flatIndex = -1;

  return (
    <div className="min-h-screen bg-cream font-body text-ink dark:bg-coal dark:text-parch">
      <header className="sticky top-0 z-40 border-b border-sandline bg-cream/95 backdrop-blur dark:border-coalline dark:bg-coal/95">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 px-4 py-3">
          <a href="#top" className="font-display text-lg font-bold leading-tight sm:text-xl">
            PHYS 102 <span className="text-sagedeep dark:text-sagelight">Final Study Guide</span>
          </a>
          <div className="flex items-center gap-2">
            <span className="hidden text-xs font-semibold text-muted dark:text-ash sm:block">
              {done}/{total} done
            </span>
            <div className="hidden h-2 w-24 overflow-hidden rounded-full bg-sand dark:bg-coalsurf2 sm:block">
              <div
                className="h-full rounded-full bg-sage transition-all dark:bg-sagelight"
                style={{ width: `${pct}%` }}
              />
            </div>
            <div className="flex items-center gap-1" title="Studying now">
              {presence.length===0 && <span className="text-xs font-semibold text-muted dark:text-ash">Just you</span>}
              {presence.map((p)=>(
                <span key={p.id} className="flex items-center gap-1 rounded-full bg-sagesoft px-2 py-1 text-xs font-semibold text-sagedeep dark:bg-sagedark dark:text-sagepale">
                  {p.avatar ? <img src={p.avatar} alt="" className="h-4 w-4 rounded-full" /> : <span className="flex h-4 w-4 items-center justify-center rounded-full bg-sage text-[10px] font-bold text-white">{p.name.replace("Anonymous ","")[0]}</span>}
                  <span className="hidden sm:inline">{p.name}{p.id===idRef.current?" (you)":""}</span>
                </span>
              ))}
            </div>
            {me ? (
              <span className="flex items-center gap-1 text-xs font-semibold">
                <img src={me.avatar} alt="" className="h-5 w-5 rounded-full" /> {me.login}
                <a href="/api/auth/logout" className="text-sagedeep underline dark:text-sagelight">Sign out</a>
              </span>
            ) : (
              <a href="/api/auth/login" className="rounded-full border border-sage px-3 py-1.5 text-xs font-bold text-sagedeep transition hover:bg-sagesoft dark:border-sagelight dark:text-sagelight dark:hover:bg-sagedark">Sign in with GitHub</a>
            )}
            <button
              onClick={toggleTheme}
              aria-label="Toggle dark mode"
              className="rounded-full border border-sandline bg-paper px-3 py-1.5 text-xs font-bold text-ink transition hover:border-sage dark:border-coalline dark:bg-coalsurf dark:text-parch dark:hover:border-sagelight"
            >
              {dark ? "☀ Light" : "☾ Dark"}
            </button>
          </div>
        </div>
        <nav className="mx-auto flex max-w-4xl gap-1 overflow-x-auto px-4 pb-2 text-xs font-semibold">
          {[
            ["#checklist", "Topics"],
            ["#scope", "Scope"],
            ["#files", "Files"],
            ["#chapters", "Chapters"],
            ["#cumulative", "Practice"],
            ["#formulas", "Formulas"],
            ["#tactics", "Tactics"],
          ].map(([href, label]) => (
            <a
              key={href}
              href={href}
              className="shrink-0 rounded-full px-3 py-1 text-sagedeep hover:bg-sagesoft dark:text-sagelight dark:hover:bg-sagedark"
            >
              {label}
            </a>
          ))}
        </nav>
      </header>

      <main id="top" className="mx-auto max-w-4xl px-4 pb-16">
        {/* Hero — exam intel */}
        <section className="mt-6 rounded-2xl border border-sandline bg-paper p-5 shadow-sm dark:border-coalline dark:bg-coalsurf sm:p-7">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-sagedeep dark:text-sagelight">
            NJIT · PHYS 102 · Prof. Keun Hyuk “Ken” Ahn · Section 005
          </p>
          <h1 className="mt-1 font-display text-4xl font-bold leading-tight sm:text-5xl">
            Final Exam Study Guide
          </h1>
          <p className="mt-2 text-[15px] leading-relaxed text-muted dark:text-ash">
            Comprehensive review of Chapters 1–9 — static equilibrium and gravitation emphasized.
            Built from the verified Canvas inventory (syllabus, Files, announcements), the Exam
            1/2/3 guides, and the solved practice exams.
          </p>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl bg-sand p-4 dark:bg-coalsurf2">
              <p className="text-xs font-bold uppercase tracking-wide text-muted dark:text-ash">
                Final exam
              </p>
              <p className="mt-1 font-display text-xl font-semibold leading-snug">
                {EXAM_INTEL.date}
              </p>
              <p className="mt-1 text-sm text-muted dark:text-ash">{EXAM_INTEL.dateNote}</p>
              <p className="mt-2 text-sm">
                <span className="font-semibold">Room: </span>
                {EXAM_INTEL.room}{" "}
                <span className="text-muted dark:text-ash">({EXAM_INTEL.roomNote})</span>
              </p>
            </div>
            <div className="rounded-xl bg-sand p-4 dark:bg-coalsurf2">
              <p className="text-xs font-bold uppercase tracking-wide text-muted dark:text-ash">
                Format
              </p>
              <p className="mt-1 text-[15px] font-semibold leading-snug">{EXAM_INTEL.format}</p>
              <p className="mt-2 text-sm">
                <span className="font-semibold">Weight: </span>
                {EXAM_INTEL.weight}
              </p>
            </div>
            <div className="rounded-xl bg-sand p-4 dark:bg-coalsurf2">
              <p className="text-xs font-bold uppercase tracking-wide text-muted dark:text-ash">
                Calculator
              </p>
              <p className="mt-1 text-[15px] leading-snug">{EXAM_INTEL.calculator}</p>
              <p className="mt-2 text-sm">
                <span className="font-semibold">Bring: </span>
                {EXAM_INTEL.bring}
              </p>
            </div>
            <div className="rounded-xl bg-sand p-4 dark:bg-coalsurf2">
              <p className="text-xs font-bold uppercase tracking-wide text-muted dark:text-ash">
                Your standing
              </p>
              <p className="mt-1 text-[15px] leading-snug">{EXAM_INTEL.standing}</p>
              <p className="mt-2 text-sm">
                <span className="font-semibold">Grade cutoffs: </span>
                {EXAM_INTEL.cutoffs}
              </p>
            </div>
          </div>

          <div className="mt-4 rounded-xl border-l-4 border-amber bg-ambersoft px-4 py-3 dark:bg-ambersoftdark">
            <p className="text-[15px] leading-relaxed">
              <span className="font-bold text-amberink dark:text-amberdark">
                No practice final was posted.{" "}
              </span>
              {EXAM_INTEL.practiceFinal}
            </p>
          </div>
          <div className="mt-3 rounded-xl border-l-4 border-sage bg-sagesoft px-4 py-3 dark:bg-sagedark">
            <p className="text-[15px] leading-relaxed">
              <span className="font-bold">No videos: </span>
              {EXAM_INTEL.videos}
            </p>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted dark:text-ash">
            <span className="font-semibold text-ink dark:text-parch">Same-day note: </span>
            {EXAM_INTEL.sameDay}
          </p>
          <p className="mt-1 text-sm leading-relaxed text-muted dark:text-ash">
            <span className="font-semibold text-ink dark:text-parch">Lab: </span>
            {EXAM_INTEL.lab}
          </p>
          <p className="mt-1 text-sm leading-relaxed text-muted dark:text-ash">
            {EXAM_INTEL.priorFormat}
          </p>
        </section>

        {/* Master topic list */}
        <section className="mt-10">
          <SectionHead
            id="checklist"
            kicker="Master topic list"
            title="Everything on the final — check it off"
          />
          <p className="mb-4 text-[15px] leading-relaxed text-muted dark:text-ash">
            Work through this list in any order — check off each topic as you finish it. Every
            item maps to a chapter of this guide. {SCOPE_INTRO}
          </p>
          <div className="mb-4 flex items-center gap-3">
            <div className="h-3 flex-1 overflow-hidden rounded-full bg-sand dark:bg-coalsurf2">
              <div
                className="h-full rounded-full bg-sage transition-all dark:bg-sagelight"
                style={{ width: `${pct}%` }}
              />
            </div>
            <span className="text-sm font-bold text-sagedeep dark:text-sagelight">
              {done} of {total} · {pct}%
            </span>
            {done > 0 && (
              <button
                onClick={reset}
                className="rounded-full border border-sandline px-3 py-1 text-xs font-semibold text-muted hover:border-brick hover:text-brick dark:border-coalline dark:text-ash dark:hover:border-bricklight dark:hover:text-bricklight"
              >
                Reset
              </button>
            )}
          </div>
          <div className="space-y-4">
            {CHECKLIST.map((group) => (
              <div
                key={group.group}
                className="rounded-2xl border border-sandline bg-paper p-4 shadow-sm dark:border-coalline dark:bg-coalsurf sm:p-5"
              >
                <h3 className="font-display text-lg font-semibold text-ink dark:text-parch">
                  {group.group}
                </h3>
                <ul className="mt-2 space-y-2">
                  {group.items.map((item) => {
                    flatIndex += 1;
                    const idx = flatIndex;
                    return (
                      <li key={idx}>
                        <label className="flex cursor-pointer items-start gap-3 text-[15px] leading-relaxed">
                          <input
                            type="checkbox"
                            className="topic-check"
                            checked={checked[idx]}
                            onChange={() => toggle(idx)}
                          />
                          <span
                            className={
                              checked[idx]
                                ? "text-muted line-through dark:text-ash"
                                : "text-ink dark:text-parch"
                            }
                          >
                            <MathTex text={item} />
                          </span>
                        </label>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Scope map */}
        <section className="mt-10">
          <SectionHead
            id="scope"
            kicker="Scope map"
            title="What is verified vs. what is not"
          />
          <div className="overflow-x-auto rounded-2xl border border-sandline bg-paper shadow-sm dark:border-coalline dark:bg-coalsurf">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="bg-sand dark:bg-coalsurf2">
                  <th className="px-4 py-3 font-semibold">Exam</th>
                  <th className="px-4 py-3 font-semibold">Verified scope</th>
                </tr>
              </thead>
              <tbody>
                {SCOPE_MAP.map((row, i) => (
                  <tr
                    key={i}
                    className="border-t border-sandline align-top dark:border-coalline"
                  >
                    <td className="px-4 py-3 font-semibold">{row.exam}</td>
                    <td className="px-4 py-3 leading-relaxed">{row.scope}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="mt-4 space-y-2">
            {SCOPE_NOTES.map((n, i) => (
              <li key={i} className="flex gap-2 text-[15px] leading-relaxed">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage dark:bg-sagelight" />
                <span>{n}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Files and practice material */}
        <section className="mt-10">
          <SectionHead
            id="files"
            kicker="Canvas — verified Dec 5"
            title="Files and practice material"
          />
          <div className="space-y-3 rounded-2xl border border-sandline bg-paper p-5 shadow-sm dark:border-coalline dark:bg-coalsurf sm:p-6">
            <p className="text-[15px] leading-relaxed">
              <span className="font-semibold">Lecture notes: </span>
              {FILES.lectures}
            </p>
            <p className="text-[15px] leading-relaxed">
              <span className="font-semibold">Formula sheet: </span>
              {FILES.formulaSheet}
            </p>
            <p className="text-[15px] leading-relaxed">
              <span className="font-semibold">Calculator policy: </span>
              {FILES.calculator}
            </p>
            <div>
              <p className="text-[15px] font-semibold">
                Practice sets (Exam 1/2/3 prep only — no practice final exists):
              </p>
              <ul className="mt-1 space-y-1">
                {FILES.practiceSets.map((p) => (
                  <li key={p.label} className="text-[15px] leading-relaxed">
                    <span className="font-semibold">{p.label}: </span>
                    {p.text}
                  </li>
                ))}
              </ul>
            </div>
            <p className="text-[15px] leading-relaxed">
              <span className="font-semibold">{FILES.noFinal} </span>
              <span className="font-semibold">{FILES.noVideos}</span>
            </p>
          </div>
        </section>

        {/* How to use */}
        <section className="mt-10">
          <SectionHead kicker="Study method" title="How to use this guide" />
          <ol className="list-decimal space-y-2 rounded-2xl border border-sandline bg-paper p-5 pl-9 shadow-sm dark:border-coalline dark:bg-coalsurf sm:p-6 sm:pl-10">
            {HOW_TO_USE.map((h, i) => (
              <li key={i} className="text-[15px] leading-relaxed">
                {h}
              </li>
            ))}
          </ol>
        </section>

        {/* One skill */}
        <section className="mt-10 rounded-2xl border border-sandline bg-sagesoft p-5 shadow-sm dark:border-coalline dark:bg-sagedark sm:p-6">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-sagedeep dark:text-sagepale">
            The one skill that decides the exam
          </p>
          <h2 className="mt-1 font-display text-2xl font-semibold sm:text-3xl">
            {ONE_SKILL.title}
          </h2>
          <ul className="mt-3 space-y-2">
            {ONE_SKILL.items.map((item, i) => (
              <li key={i} className="flex gap-2 text-[15px] leading-relaxed">
                <span className="font-semibold text-sagedeep dark:text-sagepale">
                  {item.tool} —
                </span>
                <span>{item.when}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Chapters */}
        <section id="chapters" className="mt-10 scroll-mt-24">
          <SectionHead kicker="Chapters 1–9" title="The chapters" />
          <div className="space-y-6">
            {CHAPTERS.map((ch) => (
              <ChapterSection key={ch.id} ch={ch} />
            ))}
          </div>
        </section>

        {/* Cumulative practice */}
        <section className="mt-10">
          <SectionHead
            id="cumulative"
            kicker="Your practice exam"
            title="Cumulative Practice — Mixed Problems (final-style)"
          />
          <p className="mb-4 text-[15px] leading-relaxed text-muted dark:text-ash">
            {CUMULATIVE_INTRO}
          </p>
          <ol className="space-y-3">
            {CUMULATIVE.map((p, i) => (
              <PracticeItem key={i} index={i} q={p.q} a={p.a} note={p.note} />
            ))}
          </ol>
          <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-muted dark:text-ash">
            {CUMULATIVE.map((p) => p.tags).join(" · ")}
          </p>
        </section>

        {/* Formula sheet */}
        <section className="mt-10">
          <SectionHead
            id="formulas"
            kicker="Memorize this"
            title="One-Page Formula Sheet"
          />
          <div className="overflow-x-auto rounded-2xl border border-sandline bg-paper shadow-sm dark:border-coalline dark:bg-coalsurf">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="bg-sand dark:bg-coalsurf2">
                  <th className="px-4 py-3 font-semibold">Topic</th>
                  <th className="px-4 py-3 font-semibold">Formulas</th>
                </tr>
              </thead>
              <tbody>
                {FORMULA_SHEET.map((row, i) => (
                  <tr
                    key={i}
                    className="border-t border-sandline align-top dark:border-coalline"
                  >
                    <td className="whitespace-nowrap px-4 py-3 font-semibold">
                      {row.topic}
                    </td>
                    <td className="px-4 py-3 leading-relaxed">
                      <MathTex text={row.formulas} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Exam tactics */}
        <section className="mt-10">
          <SectionHead id="tactics" kicker="Exam day" title="Exam tactics" />
          <ul className="space-y-2 rounded-2xl border border-sandline bg-paper p-5 shadow-sm dark:border-coalline dark:bg-coalsurf sm:p-6">
            {TACTICS.map((t, i) => (
              <li key={i} className="flex gap-2 text-[15px] leading-relaxed">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber" />
                <span>
                  <MathTex text={t} />
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* Still open */}
        <section className="mt-10">
          <SectionHead kicker="Open items" title="What is still open" />
          <ol className="list-decimal space-y-2 rounded-2xl border border-sandline bg-paper p-5 pl-9 shadow-sm dark:border-coalline dark:bg-coalsurf sm:p-6 sm:pl-10">
            {STILL_OPEN.map((s, i) => (
              <li key={i} className="text-[15px] leading-relaxed">
                {s}
              </li>
            ))}
          </ol>
        </section>

        <footer className="mt-12 border-t border-sandline pt-6 text-center text-sm leading-relaxed text-muted dark:border-coalline dark:text-ash">
          <p>{FOOTER_NOTE}</p>
          <p className="mt-2">
            PHYS 102 · NJIT · Prof. Ahn · Final: Wed Dec 16, 2026, 8:30–11:00 AM, ME 224
          </p>
        </footer>
      </main>
    </div>
  );
}
