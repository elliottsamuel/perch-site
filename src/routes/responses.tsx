import { getResponses, unlockResponses } from "@/lib/responses.functions";
import { RESPONSE_GROUPS, groupResponses, responsesCsv, stepToAnswer, type ResponseGroup, type SurveyResponse } from "@/lib/responses";
import { deliverFile } from "@/lib/download";
import { TAKE5_QUESTIONS, type Take5Key } from "@/lib/take5-questions";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { ChevronLeft, ChevronRight, Download, RotateCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { createFileRoute, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import logo from "@/assets/perch-logo.png.asset.json";

type Search = { view?: "all"; q?: number; list?: ResponseGroup };

export const Route = createFileRoute("/responses")({
  head: () => ({
    meta: [
      { title: "Perch — Survey Responses" },
      { name: "description", content: "Private survey responses for the Perch team." },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Perch — Survey Responses" },
      { property: "og:description", content: "Private survey responses for the Perch team." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  validateSearch: (search: Record<string, unknown>): Search => {
    const q = Number(search["q"]);
    const list = RESPONSE_GROUPS.find((g) => g.key === search["list"])?.key;
    return {
      ...(list ? { list } : {}),
      ...(search["view"] === "all" ? { view: "all" as const } : {}),
      ...(Number.isInteger(q) && q >= 2 && q <= TAKE5_QUESTIONS.length ? { q } : {}),
    };
  },
  loader: () => getResponses(),
  errorComponent: ({ error }: ErrorComponentProps) => (
    <main className="flex min-h-svh items-center justify-center bg-linen px-6 text-center text-ink">
      <p className="font-serif text-xl">{error instanceof Error ? error.message : "Something went wrong."}</p>
    </main>
  ),
  notFoundComponent: () => <main className="flex min-h-svh items-center justify-center bg-linen text-ink">Not found.</main>,
  component: ResponsesPage,
});

const dateFormat = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "America/Los_Angeles" });
const formatDate = (iso: string) => dateFormat.format(new Date(iso));

function ResponsesPage() {
  const data = Route.useLoaderData();
  const router = useRouter();
  if (!data) return <Gate onUnlock={() => router.invalidate()} />;
  return <Dashboard responses={data} />;
}

function Gate({ onUnlock }: { onUnlock: () => Promise<void> }) {
  const [value, setValue] = useState("");
  const [error, setError] = useState(false);
  const [pending, setPending] = useState(false);
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setPending(true);
    try {
      const result = await unlockResponses({ data: { password: value } });
      if (result.ok) await onUnlock();
      else setError(true);
    } catch { setError(true); }
    finally { setPending(false); }
  };
  return (
    <main className="flex min-h-svh items-center justify-center bg-linen px-6 text-ink">
      <form onSubmit={submit} className="updates-fade w-full max-w-sm text-center">
        <img src={logo.url} alt="Perch" className="mx-auto h-16 w-auto" />
        <p className="mt-8 font-serif text-xl leading-snug">Survey responses are private. Please enter the password to continue.</p>
        <input
          type="password"
          value={value}
          onChange={(e) => { setValue(e.target.value); setError(false); }}
          aria-label="Password"
          autoComplete="current-password"
          className="mt-8 w-full rounded-sm border border-ink/20 bg-background px-5 py-3 text-base outline-hidden focus:border-sage"
        />
        {error && <p className="mt-3 text-sm text-muted-foreground">That password didn’t match. Please try again.</p>}
        <Button type="submit" disabled={pending} className="mt-5 min-h-12 w-full rounded-sm bg-ink px-6 text-base text-linen hover:bg-ink/90">Enter</Button>
      </form>
    </main>
  );
}

const arrowClass = "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ink/15 text-sage-deep transition-colors hover:bg-sage-soft disabled:opacity-30";

function Dashboard({ responses }: { responses: SurveyResponse[] }) {
  const router = useRouter();
  const navigate = Route.useNavigate();
  const { view, q, list } = Route.useSearch();
  const questionIndex = (q ?? 1) - 1;
  const [currentId, setCurrentId] = useState(responses[0]?.id ?? "");
  const [overrides, setOverrides] = useState<Partial<Record<Take5Key, string>>>({});
  const [filter, setFilter] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  const refresh = async () => {
    setRefreshing(true);
    try { await router.invalidate(); } finally { setRefreshing(false); }
  };

  // Pick up new submissions without rebuilding: refresh when the tab regains focus and once a minute.
  useEffect(() => {
    const onVisible = () => { if (document.visibilityState === "visible") void router.invalidate(); };
    document.addEventListener("visibilitychange", onVisible);
    const timer = window.setInterval(onVisible, 60_000);
    return () => { document.removeEventListener("visibilitychange", onVisible); window.clearInterval(timer); };
  }, [router]);

  const byId = useMemo(() => new Map(responses.map((r) => [r.id, r])), [responses]);
  const current = byId.get(currentId) ?? responses[0];
  const currentIndex = current ? responses.indexOf(current) : -1;

  const setSearch = (next: Search) => navigate({ to: ".", search: () => next, replace: true, resetScroll: false });
  const showPerson = (id: string) => { setCurrentId(id); setOverrides({}); };
  const stepPerson = (direction: 1 | -1) => {
    const next = responses[(currentIndex + direction + responses.length) % responses.length];
    if (next) showPerson(next.id);
  };

  return (
    <main className="min-h-svh bg-linen text-ink">
      <div className="mx-auto max-w-3xl px-5 pb-20 md:px-10">
        <header className="updates-fade border-b border-ink/15 pb-7 pt-10 md:pt-14">
          <img src={logo.url} alt="Perch" className="h-12 w-auto md:h-14" />
          <p className="mt-7 text-xs font-semibold uppercase tracking-widest text-sage-deep">Take 5 survey</p>
          <div className="mt-2 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4">
            <h1 className="font-serif text-4xl leading-tight md:text-5xl">Survey responses</h1>
            <Button type="button" variant="ghost" onClick={refresh} disabled={refreshing} className="h-10 rounded-sm px-3 text-sm text-sage-deep hover:bg-sage-soft hover:text-ink">
              <RotateCw aria-hidden="true" className={refreshing ? "animate-spin" : ""} /> Refresh
            </Button>
          </div>
          <div role="group" aria-label="Totals" className="mt-6 grid grid-cols-3 gap-3">
            {RESPONSE_GROUPS.map((group) => {
              const open = list === group.key;
              return (
                <button
                  key={group.key}
                  type="button"
                  aria-pressed={open}
                  onClick={() => setSearch(open ? {} : { list: group.key })}
                  className={`rounded-sm px-4 py-3 text-left transition-colors ${open ? "bg-sage-deep text-paper" : "bg-paper hover:bg-sage-soft"}`}
                >
                  <span className={`block font-serif text-3xl ${open ? "" : "text-sage-deep"}`}>{groupResponses(responses, group.key).length}</span>
                  <span className={`mt-1 block text-xs leading-snug ${open ? "text-paper/85" : "text-muted-foreground"}`}>{group.label}</span>
                </button>
              );
            })}
          </div>
        </header>

        {responses.length === 0 || !current ? (
          <p className="py-16 text-center font-serif text-xl text-muted-foreground">No responses yet. New ones will appear here automatically.</p>
        ) : list ? (
          <PeopleList
            group={list}
            people={groupResponses(responses, list)}
            onPerson={(id) => { showPerson(id); void setSearch({}); window.scrollTo({ top: 0 }); }}
          />
        ) : (
          <>
            <div role="tablist" aria-label="How to view responses" className="mt-7 inline-flex rounded-full bg-paper p-1">
              {([["Person by person", undefined], ["All answers by question", "all"]] as const).map(([label, value]) => (
                <button
                  key={label}
                  type="button"
                  role="tab"
                  aria-selected={view === value}
                  onClick={() => setSearch(value ? { view: value, ...(q ? { q } : {}) } : {})}
                  className={`min-h-10 rounded-full px-4 text-sm transition-colors ${view === value ? "bg-sage-deep text-paper" : "text-sage-deep hover:bg-sage-soft"}`}
                >
                  {label}
                </button>
              ))}
            </div>

            {view === "all" ? (
              <AllAnswers
                responses={responses}
                questionIndex={questionIndex}
                filter={filter}
                onFilter={setFilter}
                onQuestion={(index) => setSearch({ view: "all", ...(index > 0 ? { q: index + 1 } : {}) })}
                onPerson={(id) => { showPerson(id); void setSearch({}); window.scrollTo({ top: 0 }); }}
              />
            ) : (
              <section aria-label="Person by person" className="mt-6">
                <div className="sticky top-0 z-10 -mx-5 border-b border-ink/10 bg-linen/95 px-5 py-3 backdrop-blur-sm md:-mx-10 md:px-10">
                  <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3">
                    <button type="button" aria-label="Previous person" onClick={() => stepPerson(-1)} className={arrowClass}><ChevronLeft aria-hidden="true" className="h-5 w-5" /></button>
                    <div className="min-w-0 text-center">
                      <label className="sr-only" htmlFor="person-select">Choose a person</label>
                      <select
                        id="person-select"
                        value={current.id}
                        onChange={(e) => showPerson(e.target.value)}
                        className="max-w-full truncate rounded-sm bg-transparent py-1 text-center font-serif text-xl outline-hidden focus:bg-sage-soft"
                      >
                        {responses.map((r) => <option key={r.id} value={r.id}>{r.label} · {formatDate(r.date)}</option>)}
                      </select>
                      <p className="text-xs text-muted-foreground">{currentIndex + 1} of {responses.length} · newest first{!current.completed && " · didn’t finish"}</p>
                    </div>
                    <button type="button" aria-label="Next person" onClick={() => stepPerson(1)} className={arrowClass}><ChevronRight aria-hidden="true" className="h-5 w-5" /></button>
                  </div>
                </div>

                <div className="mt-5 space-y-4">
                  {TAKE5_QUESTIONS.map((question, index) => {
                    const shown = byId.get(overrides[question.key] ?? "") ?? current;
                    const swapped = shown.id !== current.id;
                    const shift = (direction: 1 | -1) => {
                      const next = stepToAnswer(responses, shown.id, question.key, direction);
                      if (!next) return;
                      setOverrides((prev) => {
                        const { [question.key]: _removed, ...rest } = prev;
                        return next === current.id ? rest : { ...rest, [question.key]: next };
                      });
                    };
                    const others = responses.filter((r) => r.answers[question.key] && r.id !== shown.id).length;
                    return (
                      <article key={question.key} aria-label={question.label} className={`rounded-sm bg-paper p-5 md:p-7 ${swapped ? "ring-1 ring-sage" : ""}`}>
                        <p className="text-xs font-semibold uppercase tracking-widest text-sage-deep">Question {index + 1}</p>
                        <h2 className="mt-1 text-sm text-muted-foreground">{question.label}</h2>
                        <p className="mt-4 min-h-14 whitespace-pre-wrap font-serif text-xl leading-relaxed md:text-2xl">
                          {shown.answers[question.key] || <span className="text-muted-foreground">No answer</span>}
                        </p>
                        <div className="mt-5 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-t border-ink/10 pt-4">
                          <p className="min-w-0 text-sm text-muted-foreground">
                            <span className={swapped ? "font-medium text-sage-deep" : ""}>{shown.label}</span>
                            {swapped && <> · <button type="button" onClick={() => setOverrides((prev) => { const { [question.key]: _removed, ...rest } = prev; return rest; })} className="underline underline-offset-4 hover:text-ink">Back to {current.label}</button></>}
                          </p>
                          <div className="flex shrink-0 items-center gap-2">
                            <button type="button" aria-label={`Previous answer to question ${index + 1}`} disabled={others === 0} onClick={() => shift(-1)} className={`${arrowClass} h-9 w-9`}><ChevronLeft aria-hidden="true" className="h-4 w-4" /></button>
                            <button type="button" aria-label={`Next answer to question ${index + 1}`} disabled={others === 0} onClick={() => shift(1)} className={`${arrowClass} h-9 w-9`}><ChevronRight aria-hidden="true" className="h-4 w-4" /></button>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>

                <aside aria-label="Contact details" className="mt-4 rounded-sm bg-sage-soft p-5 md:p-7">
                  <p className="text-xs font-semibold uppercase tracking-widest text-sage-deep">{current.label} · {formatDate(current.date)}</p>
                  {current.stayConnected ? (
                    <dl className="mt-3 grid gap-x-8 gap-y-2 text-[0.95rem] sm:grid-cols-2">
                      <div><dt className="text-xs text-muted-foreground">Wants to stay connected</dt><dd>{current.name ?? "Yes"}</dd></div>
                      {current.email && <div className="min-w-0"><dt className="text-xs text-muted-foreground">Email</dt><dd className="truncate"><a href={`mailto:${current.email}`} className="underline underline-offset-4">{current.email}</a></dd></div>}
                      {current.phone && <div><dt className="text-xs text-muted-foreground">Phone</dt><dd><a href={`tel:${current.phone}`} className="underline underline-offset-4">{current.phone}</a></dd></div>}
                      {(current.method || current.time) && <div><dt className="text-xs text-muted-foreground">Prefers</dt><dd>{[current.method, current.time].filter(Boolean).join(" · ")}</dd></div>}
                    </dl>
                  ) : (
                    <p className="mt-3 text-[0.95rem] text-muted-foreground">
                      {current.completed ? "Did not ask to stay connected." : "Started the survey but didn’t finish, so there are no contact details."}
                      {current.email && <> Asked for a copy at <a href={`mailto:${current.email}`} className="underline underline-offset-4">{current.email}</a>.</>}
                    </p>
                  )}
                </aside>
              </section>
            )}
          </>
        )}
      </div>
    </main>
  );
}

function PeopleList({ group, people, onPerson }: { group: ResponseGroup; people: SurveyResponse[]; onPerson: (id: string) => void }) {
  const info = RESPONSE_GROUPS.find((g) => g.key === group) ?? RESPONSE_GROUPS[0];
  const download = () => {
    // The leading mark lets Excel read curly quotes and accents correctly.
    const blob = new Blob(["\uFEFF", responsesCsv(people, formatDate)], { type: "text/csv;charset=utf-8" });
    void deliverFile(blob, info.file);
  };
  return (
    <section aria-label={info.label} className="updates-fade mt-7">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4">
        <div className="min-w-0">
          <h2 className="font-serif text-3xl leading-tight">{info.label}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{people.length} {people.length === 1 ? "person" : "people"} · tap a name to read their answers</p>
        </div>
        <Button type="button" onClick={download} disabled={people.length === 0} className="h-10 shrink-0 rounded-sm bg-ink px-4 text-sm text-linen hover:bg-ink/90">
          <Download aria-hidden="true" /> Download
        </Button>
      </div>
      <ul className="mt-5 space-y-2">
        {people.map((r) => (
          <li key={r.id}>
            <button type="button" onClick={() => onPerson(r.id)} className="grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-sm bg-paper px-5 py-4 text-left transition-colors hover:bg-sage-soft">
              <span className="min-w-0">
                <span className="block truncate font-serif text-xl">{r.label}</span>
                <span className="mt-0.5 block truncate text-sm text-muted-foreground">
                  {formatDate(r.date)}{!r.completed && " · didn’t finish"}{r.stayConnected && r.email && ` · ${r.email}`}
                </span>
                {r.answers.whoYouCareFor && <span className="mt-0.5 block truncate text-sm text-muted-foreground">Cares for: {r.answers.whoYouCareFor}</span>}
              </span>
              <ChevronRight aria-hidden="true" className="h-5 w-5 shrink-0 text-sage-deep" />
            </button>
          </li>
        ))}
        {people.length === 0 && <li className="py-10 text-center text-muted-foreground">No one here yet.</li>}
      </ul>
    </section>
  );
}

function AllAnswers({ responses, questionIndex, filter, onFilter, onQuestion, onPerson }: {
  responses: SurveyResponse[];
  questionIndex: number;
  filter: string;
  onFilter: (value: string) => void;
  onQuestion: (index: number) => void;
  onPerson: (id: string) => void;
}) {
  const question = TAKE5_QUESTIONS[questionIndex] ?? TAKE5_QUESTIONS[0];
  const needle = filter.trim().toLowerCase();
  const answered = responses.filter((r) => r.answers[question.key]);
  const matches = needle ? answered.filter((r) => r.answers[question.key].toLowerCase().includes(needle)) : answered;
  return (
    <section aria-label="All answers by question" className="mt-6">
      <div role="tablist" aria-label="Question" className="flex flex-wrap gap-2">
        {TAKE5_QUESTIONS.map((item, index) => (
          <button
            key={item.key}
            type="button"
            role="tab"
            aria-selected={item.key === question.key}
            aria-label={`Question ${index + 1}: ${item.label}`}
            onClick={() => onQuestion(index)}
            className={`h-10 w-10 rounded-full text-sm transition-colors ${item.key === question.key ? "bg-sage-deep text-paper" : "bg-paper text-sage-deep hover:bg-sage-soft"}`}
          >
            {index + 1}
          </button>
        ))}
      </div>
      <h2 className="mt-5 font-serif text-3xl leading-tight md:text-4xl">{question.label}</h2>
      <div className="mt-4 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4">
        <input
          type="search"
          value={filter}
          onChange={(e) => onFilter(e.target.value)}
          placeholder="Find a word in these answers"
          aria-label="Find a word in these answers"
          className="min-w-0 rounded-sm border border-ink/15 bg-paper px-4 py-2.5 text-base outline-hidden focus:border-sage"
        />
        <p className="text-sm text-muted-foreground">{matches.length} of {answered.length} answers</p>
      </div>
      <ul className="mt-5 space-y-3">
        {matches.map((r) => (
          <li key={r.id} className="rounded-sm bg-paper p-5 md:p-6">
            <p className="whitespace-pre-wrap font-serif text-lg leading-relaxed md:text-xl">{r.answers[question.key]}</p>
            <p className="mt-4 text-sm text-muted-foreground">
              <button type="button" onClick={() => onPerson(r.id)} className="text-sage-deep underline underline-offset-4 hover:text-ink">{r.label}</button>
              {" · "}{formatDate(r.date)}
              {question.key !== "whoYouCareFor" && r.answers.whoYouCareFor && <> · cares for: {r.answers.whoYouCareFor}</>}
            </p>
          </li>
        ))}
        {matches.length === 0 && <li className="py-10 text-center text-muted-foreground">{needle ? "No answers contain that word." : "No one has answered this question yet."}</li>}
      </ul>
    </section>
  );
}
