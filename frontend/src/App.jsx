import { useCallback, useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Building2,
  Check,
  Clock3,
  Compass,
  MapPin,
  Menu,
  Search,
  Sparkles,
  UsersRound,
  X,
} from "lucide-react";
import { applyToJob, fetchJobs, register, signIn } from "./api.js";

const typeLabels = {
  full_time: "Full-time",
  part_time: "Part-time",
  contract: "Contract",
  internship: "Internship",
  remote: "Remote",
};

const companyColors = ["bg-violet-100 text-violet-700", "bg-sky-100 text-sky-700", "bg-amber-100 text-amber-700", "bg-emerald-100 text-emerald-700"];

function getStoredUser() {
  try {
    return JSON.parse(localStorage.getItem("jobsphere.user") || "null");
  } catch {
    return null;
  }
}

function App() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filters, setFilters] = useState({ search: "", location: "" });
  const [user, setUser] = useState(getStoredUser);
  const [dialog, setDialog] = useState(null);
  const [mobileMenu, setMobileMenu] = useState(false);

  const loadJobs = useCallback(async (nextFilters) => {
    setLoading(true);
    setError("");
    try {
      const data = await fetchJobs(nextFilters);
      setJobs(Array.isArray(data) ? data : data.results || []);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadJobs(filters);
  }, [filters, loadJobs]);

  function updateFilter(event) {
    setFilters((current) => ({
      ...current,
      job_type: "",
      [event.target.name]: event.target.value,
    }));
  }

  async function handleAuth(values, mode) {
    if (mode === "register") await register(values);
    const tokens = await signIn(values.username, values.password);
    const nextUser = {
      username: values.username,
      role: mode === "register" ? values.role : decodeRole(tokens.access),
    };
    localStorage.setItem("jobsphere.access", tokens.access);
    if (tokens.refresh) localStorage.setItem("jobsphere.refresh", tokens.refresh);
    localStorage.setItem("jobsphere.user", JSON.stringify(nextUser));
    setUser(nextUser);
    setDialog(null);
  }

  function signOut() {
    ["jobsphere.access", "jobsphere.refresh", "jobsphere.user"].forEach((key) => localStorage.removeItem(key));
    setUser(null);
  }

  async function submitApplication(job, coverLetter) {
    if (!user) {
      setDialog({ type: "auth", mode: "login", message: "Sign in to apply for this role." });
      return;
    }
    if (user.role !== "candidate") {
      setDialog({ type: "notice", title: "Candidate account required", message: "Applications can only be submitted from a candidate account." });
      return;
    }
    try {
      await applyToJob(job.id, coverLetter);
      setDialog({ type: "notice", title: "Application sent", message: `Your application for ${job.title} is on its way. Good luck!` });
    } catch (requestError) {
      setDialog({ type: "notice", title: "Could not apply", message: requestError.message });
    }
  }

  return (
    <div className="min-h-screen bg-[#f7f8fb] text-slate-900">
      <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] max-w-[1240px] items-center justify-between px-5 lg:px-8">
          <a href="#" className="flex items-center gap-2.5" aria-label="JobSphere home">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-200"><BriefcaseBusiness size={19} /></span>
            <span className="text-[19px] font-extrabold tracking-tight">job<span className="text-indigo-600">sphere</span></span>
          </a>
          <nav className={`${mobileMenu ? "absolute inset-x-0 top-[76px] flex flex-col border-b bg-white p-5 shadow-lg" : "hidden"} gap-7 text-sm font-medium text-slate-600 md:static md:flex md:flex-row md:border-0 md:bg-transparent md:p-0 md:shadow-none`}>
            <a className="transition hover:text-indigo-600" href="#jobs" onClick={() => setMobileMenu(false)}>Find jobs</a>
            <a className="transition hover:text-indigo-600" href="#how-it-works" onClick={() => setMobileMenu(false)}>How it works</a>
            <a className="transition hover:text-indigo-600" href="#companies" onClick={() => setMobileMenu(false)}>Companies</a>
            <a className="transition hover:text-indigo-600" href="#resources" onClick={() => setMobileMenu(false)}>Career advice</a>
          </nav>
          <div className="hidden items-center gap-3 md:flex">
            {user ? (
              <>
                <span className="text-sm font-semibold text-slate-700">Hi, {user.username}</span>
                <button onClick={signOut} className="rounded-full border border-slate-200 px-5 py-2.5 text-sm font-semibold transition hover:border-indigo-300 hover:text-indigo-600">Log out</button>
              </>
            ) : (
              <>
                <button onClick={() => setDialog({ type: "auth", mode: "login" })} className="px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:text-indigo-600">Log in</button>
                <button onClick={() => setDialog({ type: "auth", mode: "register" })} className="rounded-full bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-200 transition hover:bg-indigo-700">Create account</button>
              </>
            )}
          </div>
          <button className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 md:hidden" onClick={() => setMobileMenu((open) => !open)} aria-label="Toggle menu"><Menu size={19} /></button>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden border-b border-slate-100 bg-white">
          <div className="pointer-events-none absolute -right-32 -top-32 h-[560px] w-[560px] rounded-full bg-indigo-50/80 blur-[2px]" />
          <div className="pointer-events-none absolute right-[15%] top-16 h-48 w-48 rounded-full border border-indigo-100/70" />
          <div className="relative mx-auto grid max-w-[1240px] items-center gap-10 px-5 pb-16 pt-14 md:grid-cols-[1.05fr_.95fr] md:gap-6 md:pb-20 md:pt-20 lg:px-8">
            <div className="relative z-10">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50/70 px-3.5 py-2 text-xs font-bold tracking-wide text-indigo-700"><Sparkles size={14} /> YOUR NEXT CHAPTER STARTS HERE</div>
              <h1 className="max-w-[620px] text-[44px] font-extrabold leading-[1.08] tracking-[-.045em] text-slate-950 sm:text-6xl">Find work that <span className="text-indigo-600">moves you</span> forward.</h1>
              <p className="mt-6 max-w-lg text-base leading-7 text-slate-500 sm:text-lg">Discover meaningful work, meet ambitious teams, and find the role that feels like your next big step.</p>
              <form className="mt-9 flex flex-col gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-[0_16px_50px_-25px_rgba(54,63,121,.32)] sm:flex-row sm:items-center" onSubmit={(event) => { event.preventDefault(); loadJobs(filters); document.getElementById("jobs")?.scrollIntoView({ behavior: "smooth" }); }}>
                <label className="flex flex-1 items-center gap-3 px-3 py-2.5"><Search size={19} className="shrink-0 text-slate-400" /><input name="search" value={filters.search} onChange={updateFilter} placeholder="Job title, keyword or company" className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400" /></label>
                <span className="hidden h-8 w-px bg-slate-200 sm:block" />
                <label className="flex flex-1 items-center gap-3 px-3 py-2.5"><MapPin size={19} className="shrink-0 text-slate-400" /><input name="location" value={filters.location} onChange={updateFilter} placeholder="City or remote" className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400" /></label>
                <button type="submit" className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-indigo-700">Search jobs <ArrowRight size={16} /></button>
              </form>
              <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-slate-500"><span className="font-semibold text-slate-600">Popular:</span>{["Product designer", "Marketing", "Remote", "Engineering"].map((item) => <button key={item} onClick={() => { const next = { ...filters, search: item }; setFilters(next); }} className="rounded-full bg-slate-100 px-3 py-1.5 transition hover:bg-indigo-100 hover:text-indigo-700">{item}</button>)}</div>
            </div>
            <div className="relative mx-auto hidden h-[410px] w-full max-w-[480px] items-center justify-center md:flex">
              <div className="absolute h-[330px] w-[330px] rounded-full bg-gradient-to-br from-indigo-100 via-violet-50 to-sky-100" />
              <div className="absolute right-8 top-10 h-24 w-24 rounded-[30px] border border-white/80 bg-white/50 rotate-12 backdrop-blur" />
              <div className="absolute bottom-7 left-10 h-16 w-16 rounded-full bg-amber-200/70" />
              <div className="absolute left-4 top-[90px] rounded-2xl border border-white bg-white/90 p-4 shadow-xl shadow-indigo-100/70 backdrop-blur">
                <div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-100 text-emerald-700"><Check size={19} /></span><div><p className="text-xs font-semibold text-slate-400">APPLICATION STATUS</p><p className="mt-1 text-sm font-bold">You’re shortlisted!</p></div></div>
              </div>
              <div className="absolute bottom-14 right-0 w-[260px] rounded-2xl border border-white bg-white p-5 shadow-xl shadow-indigo-100/80">
                <div className="flex items-start justify-between"><div className="grid h-11 w-11 place-items-center rounded-xl bg-orange-100 text-orange-600"><BriefcaseBusiness size={20} /></div><span className="rounded-full bg-indigo-50 px-2.5 py-1 text-[10px] font-bold text-indigo-600">JUST ADDED</span></div>
                <p className="mt-4 text-base font-bold">Product Designer</p><p className="mt-1 text-xs text-slate-500">Brightside Studio · Remote</p>
                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3"><span className="text-xs font-semibold text-slate-600">$85k – $110k</span><span className="text-xs font-semibold text-indigo-600">View role <ArrowUpRight size={12} className="inline" /></span></div>
              </div>
              <div className="absolute right-7 top-8 grid h-[62px] w-[62px] place-items-center rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-300 rotate-6"><Compass size={27} /></div>
            </div>
          </div>
          <div className="relative border-t border-slate-100 bg-white/80">
            <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-6 px-5 py-5 lg:px-8">
              <div className="flex items-center gap-3 text-xs font-semibold text-slate-500"><UsersRound size={17} className="text-indigo-500" /><span><b className="text-slate-800">10k+</b> people found their fit</span></div>
              <div className="hidden items-center gap-9 text-sm font-extrabold tracking-tight text-slate-300 sm:flex"><span>layers</span><span className="italic">orbit</span><span>◈ northstar</span><span className="tracking-widest">mosaic</span><span>◉ horizon</span></div>
              <a href="#jobs" className="flex items-center gap-2 text-xs font-bold text-indigo-600">Explore open roles <ArrowDown size={14} /></a>
            </div>
          </div>
        </section>

        <section id="jobs" className="mx-auto max-w-[1240px] scroll-mt-24 px-5 py-16 lg:px-8 lg:py-20">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div><p className="mb-3 text-xs font-extrabold tracking-[.15em] text-indigo-600">GOOD THINGS ARE HAPPENING</p><h2 className="text-3xl font-extrabold tracking-tight sm:text-[38px]">A few roles to get you started.</h2><p className="mt-3 text-sm text-slate-500">Fresh opportunities from teams you’ll love.</p></div>
            <button onClick={() => { setFilters({ search: "", location: "" }); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="hidden items-center gap-2 text-sm font-bold text-indigo-600 sm:flex">View all jobs <ArrowRight size={16} /></button>
          </div>
          <div className="mb-5 flex flex-wrap gap-2">
            {["All jobs", "Full-time", "Remote", "Design", "Engineering"].map((filter, index) => <button key={filter} onClick={() => {
              if (index === 0) setFilters({ search: "", location: "", job_type: "" });
              else if (index === 1) setFilters((current) => ({ ...current, job_type: "full_time", search: "" }));
              else if (index === 2) setFilters((current) => ({ ...current, job_type: "remote", search: "" }));
              else setFilters((current) => ({ ...current, job_type: "", search: filter }));
            }} className={`rounded-full px-4 py-2 text-xs font-bold transition ${index === 0 && !filters.search && !filters.job_type ? "bg-slate-900 text-white" : "border border-slate-200 bg-white text-slate-600 hover:border-indigo-200 hover:text-indigo-600"}`}>{filter}</button>)}
          </div>
          {loading ? <div className="grid gap-4 md:grid-cols-2"><div className="h-52 animate-pulse rounded-2xl bg-slate-200/70" /><div className="h-52 animate-pulse rounded-2xl bg-slate-200/70" /></div> : error ? <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-sm text-rose-700"><p className="font-bold">We couldn’t load the latest roles.</p><p className="mt-1">{error}</p><button onClick={() => loadJobs(filters)} className="mt-3 font-bold underline">Try again</button></div> : jobs.length === 0 ? <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center"><div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-indigo-50 text-indigo-600"><Search size={21} /></div><h3 className="mt-4 text-lg font-bold">No matching roles yet</h3><p className="mt-1 text-sm text-slate-500">Try another title or location and we’ll keep looking.</p></div> : <div className="grid gap-4 md:grid-cols-2">{jobs.slice(0, 6).map((job, index) => <JobCard key={job.id} job={job} index={index} onSelect={() => setDialog({ type: "job", job })} />)}</div>}
          {!loading && jobs.length > 6 && <button onClick={() => setDialog({ type: "all-jobs" })} className="mx-auto mt-8 flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-bold transition hover:border-indigo-300 hover:text-indigo-600">Explore all {jobs.length} roles <ArrowRight size={15} /></button>}
        </section>

        <section id="how-it-works" className="border-y border-slate-100 bg-white">
          <div className="mx-auto max-w-[1240px] px-5 py-16 lg:px-8 lg:py-20">
            <div className="mx-auto max-w-xl text-center"><p className="mb-3 text-xs font-extrabold tracking-[.15em] text-indigo-600">LESS SCROLLING, MORE MOMENTUM</p><h2 className="text-3xl font-extrabold tracking-tight sm:text-[38px]">A better way to find your fit.</h2><p className="mt-3 text-sm leading-6 text-slate-500">A thoughtful job search doesn’t have to be complicated. We make every next step feel clear.</p></div>
            <div className="mt-12 grid gap-8 sm:grid-cols-3">
              {[{ icon: Search, title: "Find your direction", text: "Explore roles that match what you’re good at and where you want to go.", color: "bg-indigo-50 text-indigo-600" }, { icon: Building2, title: "Meet your people", text: "Get to know great teams and the work, values, and people behind them.", color: "bg-emerald-50 text-emerald-600" }, { icon: Sparkles, title: "Make your next move", text: "Apply with confidence and keep your opportunities all in one place.", color: "bg-amber-50 text-amber-600" }].map(({ icon: Icon, title, text, color }, index) => <div key={title} className="relative rounded-2xl border border-slate-100 bg-[#fbfbfd] p-6"><span className="absolute right-6 top-6 text-xs font-extrabold text-slate-300">0{index + 1}</span><div className={`grid h-12 w-12 place-items-center rounded-2xl ${color}`}><Icon size={21} /></div><h3 className="mt-5 text-lg font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-500">{text}</p></div>)}
            </div>
          </div>
        </section>

        <section id="companies" className="mx-auto max-w-[1240px] px-5 py-16 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-8 rounded-[28px] bg-indigo-600 p-8 text-white sm:flex-row sm:items-center sm:p-12">
            <div className="max-w-xl"><p className="mb-3 text-xs font-extrabold tracking-[.15em] text-indigo-200">FOR THE NEXT-GEN WORKFORCE</p><h2 className="text-3xl font-extrabold tracking-tight sm:text-[38px]">Your next opportunity is closer than you think.</h2><p className="mt-4 text-sm leading-6 text-indigo-100">Create your free profile, discover new roles, and keep your search moving forward.</p></div>
            <button onClick={() => setDialog({ type: "auth", mode: "register" })} className="shrink-0 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-indigo-700 transition hover:bg-indigo-50">Get started <ArrowRight size={15} className="ml-1 inline" /></button>
          </div>
        </section>
      </main>

      <footer id="resources" className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-7 px-5 py-9 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <div><a href="#" className="flex items-center gap-2 font-extrabold"><span className="grid h-8 w-8 place-items-center rounded-lg bg-indigo-600 text-white"><BriefcaseBusiness size={16} /></span>jobsphere</a><p className="mt-2 text-xs text-slate-400">Make room for what’s next.</p></div>
          <div className="flex flex-wrap gap-x-6 gap-y-3 text-xs font-semibold text-slate-500"><a href="#jobs" className="hover:text-indigo-600">Browse jobs</a><a href="#how-it-works" className="hover:text-indigo-600">How it works</a><button onClick={() => setDialog({ type: "auth", mode: "register" })} className="hover:text-indigo-600">Create an account</button></div>
          <p className="text-xs text-slate-400">© 2026 JobSphere. Built for your next chapter.</p>
        </div>
      </footer>

      {dialog?.type === "auth" && <AuthDialog initialMode={dialog.mode} message={dialog.message} onClose={() => setDialog(null)} onSubmit={handleAuth} />}
      {dialog?.type === "job" && <JobDialog job={dialog.job} onClose={() => setDialog(null)} onApply={submitApplication} />}
      {dialog?.type === "notice" && <NoticeDialog {...dialog} onClose={() => setDialog(null)} />}
      {dialog?.type === "all-jobs" && <AllJobsDialog jobs={jobs} onClose={() => setDialog(null)} onSelect={(job) => setDialog({ type: "job", job })} />}
    </div>
  );
}

function JobCard({ job, index, onSelect }) {
  const company = job.company_name || "Great company";
  const type = typeLabels[job.job_type] || job.job_type || "Full-time";
  return (
    <button onClick={onSelect} className="group relative flex min-h-[205px] flex-col rounded-2xl border border-slate-200/80 bg-white p-5 text-left shadow-[0_2px_8px_rgba(15,23,42,.02)] transition duration-200 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-[0_16px_38px_-22px_rgba(79,70,229,.32)] sm:p-6">
      <div className="flex items-start justify-between gap-4"><div className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl text-sm font-extrabold ${companyColors[index % companyColors.length]}`}>{company.slice(0, 1).toUpperCase()}</div><span className="rounded-full bg-slate-100 px-3 py-1.5 text-[10px] font-bold text-slate-600">{type}</span></div>
      <h3 className="mt-4 text-lg font-bold tracking-tight group-hover:text-indigo-700">{job.title}</h3>
      <p className="mt-1 text-sm font-medium text-slate-500">{company}</p>
      <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-5 text-xs text-slate-500"><span className="flex items-center gap-1.5"><MapPin size={14} />{job.location || "Flexible"}</span><span className="flex items-center gap-1.5"><Clock3 size={14} />{job.experience_level ? `${job.experience_level} level` : "New listing"}</span><span className="ml-auto flex items-center gap-1 font-bold text-indigo-600">Details <ArrowUpRight size={14} /></span></div>
    </button>
  );
}

function JobDialog({ job, onClose, onApply }) {
  const [coverLetter, setCoverLetter] = useState("");
  return (
    <Modal onClose={onClose}>
      <div className="max-h-[90vh] overflow-y-auto p-6 sm:p-8">
        <div className="flex items-start justify-between"><div><p className="text-xs font-extrabold tracking-widest text-indigo-600">OPEN POSITION</p><h2 className="mt-2 pr-6 text-2xl font-extrabold tracking-tight">{job.title}</h2><p className="mt-2 text-sm text-slate-500">{job.company_name || "Great company"} · {job.location}</p></div><button onClick={onClose} className="rounded-full p-2 text-slate-400 hover:bg-slate-100" aria-label="Close"><X size={20} /></button></div>
        <div className="my-6 flex flex-wrap gap-2"><span className="rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-700">{typeLabels[job.job_type] || job.job_type}</span>{job.experience_level && <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-600">{job.experience_level} level</span>}</div>
        <div className="space-y-5 text-sm leading-6 text-slate-600"><div><h3 className="mb-1 font-bold text-slate-900">About the role</h3><p className="whitespace-pre-line">{job.description}</p></div>{job.responsibilities && <div><h3 className="mb-1 font-bold text-slate-900">What you’ll do</h3><p className="whitespace-pre-line">{job.responsibilities}</p></div>}{job.requirements && <div><h3 className="mb-1 font-bold text-slate-900">What you bring</h3><p className="whitespace-pre-line">{job.requirements}</p></div>}{job.skills && <div><h3 className="mb-1 font-bold text-slate-900">Skills</h3><p>{job.skills}</p></div>}</div>
        <label className="mt-6 block text-sm font-bold text-slate-800">A short note to the hiring team <span className="font-normal text-slate-400">(optional)</span><textarea value={coverLetter} onChange={(event) => setCoverLetter(event.target.value)} rows="3" placeholder="Tell them what makes this role exciting for you..." className="mt-2 w-full resize-y rounded-xl border border-slate-200 p-3 text-sm font-normal outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-50" /></label>
        <button onClick={() => onApply(job, coverLetter)} className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-indigo-700">Apply for this job <ArrowRight size={16} /></button>
      </div>
    </Modal>
  );
}

function AuthDialog({ initialMode, message, onClose, onSubmit }) {
  const [mode, setMode] = useState(initialMode);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [values, setValues] = useState({ username: "", email: "", password: "", first_name: "", last_name: "", role: "candidate" });
  const update = (event) => setValues((current) => ({ ...current, [event.target.name]: event.target.value }));
  async function submit(event) {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      await onSubmit(values, mode);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <Modal onClose={onClose}>
      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between"><div><span className="grid h-11 w-11 place-items-center rounded-xl bg-indigo-50 text-indigo-600"><BriefcaseBusiness size={20} /></span><h2 className="mt-4 text-2xl font-extrabold tracking-tight">{mode === "login" ? "Welcome back" : "Find your next chapter"}</h2><p className="mt-1 text-sm text-slate-500">{message || (mode === "login" ? "Sign in to pick up where you left off." : "Create your free JobSphere account.")}</p></div><button onClick={onClose} className="rounded-full p-2 text-slate-400 hover:bg-slate-100" aria-label="Close"><X size={20} /></button></div>
        <form onSubmit={submit} className="mt-6 space-y-3">
          {mode === "register" && <><div className="grid grid-cols-2 gap-3"><Field name="first_name" label="First name" value={values.first_name} onChange={update} required /><Field name="last_name" label="Last name" value={values.last_name} onChange={update} required /></div><Field name="email" label="Email address" type="email" value={values.email} onChange={update} required /><label className="block text-xs font-bold text-slate-700">I’m joining as<select name="role" value={values.role} onChange={update} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm font-medium outline-none focus:border-indigo-400"><option value="candidate">Candidate looking for a role</option><option value="recruiter">Recruiter hiring talent</option></select></label></>}
          <Field name="username" label="Username" autoComplete="username" value={values.username} onChange={update} required />
          <Field name="password" label="Password" type="password" autoComplete={mode === "login" ? "current-password" : "new-password"} value={values.password} onChange={update} required minLength={8} />
          {error && <p role="alert" className="rounded-xl bg-rose-50 px-3 py-2.5 text-sm text-rose-700">{error}</p>}
          <button disabled={busy} className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-indigo-700 disabled:opacity-60">{busy ? "One moment..." : mode === "login" ? "Sign in" : "Create account"} <ArrowRight size={15} /></button>
        </form>
        <p className="mt-5 text-center text-sm text-slate-500">{mode === "login" ? "New to JobSphere?" : "Already have an account?"} <button onClick={() => { setMode(mode === "login" ? "register" : "login"); setError(""); }} className="font-bold text-indigo-600 hover:underline">{mode === "login" ? "Create an account" : "Sign in"}</button></p>
      </div>
    </Modal>
  );
}

function Field({ label, ...props }) {
  return <label className="block text-xs font-bold text-slate-700">{label}<input {...props} className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-3 text-sm font-medium outline-none transition placeholder:font-normal placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-50" /></label>;
}

function NoticeDialog({ title, message, onClose }) {
  return <Modal onClose={onClose}><div className="p-8 text-center"><span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-emerald-50 text-emerald-600"><Check size={22} /></span><h2 className="mt-4 text-xl font-extrabold">{title}</h2><p className="mt-2 text-sm leading-6 text-slate-500">{message}</p><button onClick={onClose} className="mt-6 w-full rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white hover:bg-indigo-700">Done</button></div></Modal>;
}

function AllJobsDialog({ jobs, onClose, onSelect }) {
  return <Modal onClose={onClose}><div className="max-h-[85vh] overflow-y-auto p-6"><div className="mb-4 flex items-center justify-between"><h2 className="text-xl font-extrabold">All open roles</h2><button onClick={onClose} className="rounded-full p-2 text-slate-400 hover:bg-slate-100" aria-label="Close"><X size={19} /></button></div><div className="space-y-2">{jobs.map((job, index) => <button key={job.id} onClick={() => onSelect(job)} className="flex w-full items-center gap-3 rounded-xl border border-slate-100 p-3 text-left hover:border-indigo-200 hover:bg-indigo-50/30"><span className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg text-sm font-extrabold ${companyColors[index % companyColors.length]}`}>{(job.company_name || "J").slice(0, 1)}</span><span className="min-w-0 flex-1"><span className="block truncate text-sm font-bold">{job.title}</span><span className="mt-1 block text-xs text-slate-500">{job.company_name} · {job.location}</span></span><ArrowUpRight size={16} className="text-slate-400" /></button>)}</div></div></Modal>;
}

function Modal({ children, onClose }) {
  useEffect(() => {
    const onKeyDown = (event) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);
  return <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 p-4 backdrop-blur-sm" onMouseDown={(event) => event.target === event.currentTarget && onClose()}><div role="dialog" aria-modal="true" className="w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl">{children}</div></div>;
}

function decodeRole(token) {
  try {
    const payload = JSON.parse(atob(token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")));
    return payload.role || "candidate";
  } catch {
    return "candidate";
  }
}

export default App;
