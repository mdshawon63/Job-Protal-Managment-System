import { useEffect, useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, BriefcaseBusiness, Check, Compass, Sparkles, UsersRound } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { fetchJobs } from "../api.js";
import Reveal from "../component/Reveal.jsx";
import JobResults from "../component/JobResults.jsx";
import SearchBar from "../component/SearchBar.jsx";

const emptyFilters = { search: "", location: "" };

export default function HomePage() {
  const [values, setValues] = useState(emptyFilters);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");
    fetchJobs({ page_size: 4 })
      .then((data) => {
        if (active) setJobs(Array.isArray(data) ? data : data.results || []);
      })
      .catch((requestError) => {
        if (active) setError(requestError.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, [retry]);

  function searchJobs(event) {
    event.preventDefault();
    const params = new URLSearchParams();
    if (values.search) params.set("search", values.search);
    if (values.location) params.set("location", values.location);
    navigate(`/jobs${params.size ? `?${params}` : ""}`);
  }

  function usePopularSearch(term) {
    const params = new URLSearchParams();
    if (term === "Remote") params.set("job_type", "remote");
    else params.set("search", term);
    navigate(`/jobs?${params}`);
  }

  return (
    <>
      <section className="relative overflow-hidden border-b border-slate-100 bg-white">
        <div className="pointer-events-none absolute -right-32 -top-32 h-[560px] w-[560px] rounded-full bg-indigo-50/80 blur-[2px]" />
        <div className="pointer-events-none absolute right-[15%] top-16 h-48 w-48 rounded-full border border-indigo-100/70" />
        <div className="relative mx-auto grid max-w-[1240px] items-center gap-10 px-5 pb-16 pt-14 md:grid-cols-[1.05fr_.95fr] md:gap-6 md:pb-20 md:pt-20 lg:px-8">
          <motion.div
            className="relative z-10"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50/70 px-3.5 py-2 text-xs font-bold tracking-wide text-indigo-700"><Sparkles size={14} /> YOUR NEXT CHAPTER STARTS HERE</div>
            <h1 className="max-w-[620px] text-[44px] font-extrabold leading-[1.08] tracking-[-.045em] text-slate-950 sm:text-6xl">Find work that <span className="text-indigo-600">moves you</span> forward.</h1>
            <p className="mt-6 max-w-lg text-base leading-7 text-slate-500 sm:text-lg">Discover meaningful work, meet ambitious teams, and find the role that feels like your next big step.</p>
            <div className="mt-9">
              <SearchBar values={values} onChange={(event) => setValues((current) => ({ ...current, [event.target.name]: event.target.value }))} onSubmit={searchJobs} />
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-slate-500">
              <span className="font-semibold text-slate-600">Popular:</span>
              {["Product designer", "Marketing", "Remote", "Engineering"].map((item) => <button key={item} onClick={() => usePopularSearch(item)} className="rounded-full bg-slate-100 px-3 py-1.5 transition hover:bg-indigo-100 hover:text-indigo-700">{item}</button>)}
            </div>
          </motion.div>
          <div className="relative mx-auto hidden h-[410px] w-full max-w-[480px] items-center justify-center md:flex">
            <motion.div
              className="absolute h-[330px] w-[330px] rounded-full bg-gradient-to-br from-indigo-100 via-violet-50 to-sky-100"
              animate={reduceMotion ? undefined : { scale: [1, 1.035, 1] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            />
            <div className="absolute right-8 top-10 h-24 w-24 rotate-12 rounded-[30px] border border-white/80 bg-white/50 backdrop-blur" />
            <div className="absolute bottom-7 left-10 h-16 w-16 rounded-full bg-amber-200/70" />
            <motion.div
              className="absolute left-4 top-[90px] rounded-2xl border border-white bg-white/90 p-4 shadow-xl shadow-indigo-100/70 backdrop-blur"
              animate={reduceMotion ? undefined : { y: [0, -7, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-100 text-emerald-700"><Check size={19} /></span><div><p className="text-xs font-semibold text-slate-400">APPLICATION STATUS</p><p className="mt-1 text-sm font-bold">You’re shortlisted!</p></div></div>
            </motion.div>
            <motion.div
              className="absolute bottom-14 right-0 w-[260px] rounded-2xl border border-white bg-white p-5 shadow-xl shadow-indigo-100/80"
              animate={reduceMotion ? undefined : { y: [0, 7, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
            >
              <div className="flex items-start justify-between"><div className="grid h-11 w-11 place-items-center rounded-xl bg-orange-100 text-orange-600"><BriefcaseBusiness size={20} /></div><span className="rounded-full bg-indigo-50 px-2.5 py-1 text-[10px] font-bold text-indigo-600">JUST ADDED</span></div>
              <p className="mt-4 text-base font-bold">Product Designer</p><p className="mt-1 text-xs text-slate-500">Brightside Studio · Remote</p>
              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3"><span className="text-xs font-semibold text-slate-600">$85k – $110k</span><span className="text-xs font-semibold text-indigo-600">View role <ArrowUpRight size={12} className="inline" /></span></div>
            </motion.div>
            <div className="absolute right-7 top-8 grid h-[62px] w-[62px] rotate-6 place-items-center rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-300"><Compass size={27} /></div>
          </div>
        </div>
        <div className="relative border-t border-slate-100 bg-white/80">
          <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-6 px-5 py-5 lg:px-8">
            <div className="flex items-center gap-3 text-xs font-semibold text-slate-500"><UsersRound size={17} className="text-indigo-500" /><span><b className="text-slate-800">10k+</b> people found their fit</span></div>
            <div className="hidden items-center gap-9 text-sm font-extrabold tracking-tight text-slate-300 sm:flex"><span>layers</span><span className="italic">orbit</span><span>◈ northstar</span><span className="tracking-widest">mosaic</span><span>◉ horizon</span></div>
            <a href="#latest-jobs" className="flex items-center gap-2 text-xs font-bold text-indigo-600">Explore open roles <ArrowDown size={14} /></a>
          </div>
        </div>
      </section>

      <section id="latest-jobs" className="mx-auto max-w-[1240px] scroll-mt-24 px-5 py-16 lg:px-8 lg:py-20">
        <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div><p className="mb-3 text-xs font-extrabold tracking-[.15em] text-indigo-600">GOOD THINGS ARE HAPPENING</p><h2 className="text-3xl font-extrabold tracking-tight sm:text-[38px]">A few roles to get you started.</h2><p className="mt-3 text-sm text-slate-500">Fresh opportunities from teams you’ll love.</p></div>
          <button onClick={() => navigate("/jobs")} className="hidden items-center gap-2 text-sm font-bold text-indigo-600 sm:flex">View all jobs <ArrowRight size={16} /></button>
        </Reveal>
        <JobResults jobs={jobs} loading={loading} error={error} onRetry={() => setRetry((value) => value + 1)} />
      </section>

      <section id="companies" className="mx-auto max-w-[1240px] px-5 py-4 pb-16 lg:px-8">
        <Reveal className="flex flex-col items-start justify-between gap-8 rounded-[28px] bg-indigo-600 p-8 text-white sm:flex-row sm:items-center sm:p-12">
          <div className="max-w-xl"><p className="mb-3 text-xs font-extrabold tracking-[.15em] text-indigo-200">FOR THE NEXT-GEN WORKFORCE</p><h2 className="text-3xl font-extrabold tracking-tight sm:text-[38px]">Your next opportunity is closer than you think.</h2><p className="mt-4 text-sm leading-6 text-indigo-100">Create your free profile, discover new roles, and keep your search moving forward.</p></div>
          <button onClick={() => navigate("/register")} className="shrink-0 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-indigo-700 transition hover:bg-indigo-50">Get started <ArrowRight size={15} className="ml-1 inline" /></button>
        </Reveal>
      </section>
    </>
  );
}
