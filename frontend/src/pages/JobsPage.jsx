import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { fetchJobs } from "../api.js";
import JobResults from "../component/JobResults.jsx";
import SearchBar from "../component/SearchBar.jsx";

const jobTypes = [
  { label: "All jobs", value: "" },
  { label: "Full-time", value: "full_time" },
  { label: "Remote", value: "remote" },
];

export default function JobsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const filters = useMemo(() => ({
    search: searchParams.get("search") || "",
    location: searchParams.get("location") || "",
    job_type: searchParams.get("job_type") || "",
  }), [searchParams]);
  const [values, setValues] = useState(filters);
  const [jobs, setJobs] = useState([]);
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);

  useEffect(() => setValues(filters), [filters]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");
    fetchJobs({ ...filters, page_size: 50 })
      .then((data) => {
        if (!active) return;
        setJobs(Array.isArray(data) ? data : data.results || []);
        setCount(Array.isArray(data) ? data.length : data.count || 0);
      })
      .catch((requestError) => {
        if (active) setError(requestError.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, [filters, retry]);

  function submitSearch(event) {
    event.preventDefault();
    const next = new URLSearchParams();
    if (values.search) next.set("search", values.search);
    if (values.location) next.set("location", values.location);
    setSearchParams(next);
  }

  function selectType(jobType) {
    const next = new URLSearchParams(searchParams);
    if (jobType) next.set("job_type", jobType);
    else next.delete("job_type");
    setSearchParams(next);
  }

  return (
    <section className="mx-auto min-h-[70vh] max-w-[1240px] px-5 py-12 lg:px-8 lg:py-16">
      <div className="mb-8 max-w-2xl">
        <p className="mb-3 text-xs font-extrabold tracking-[.15em] text-indigo-600">YOUR NEXT STEP</p>
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-[40px]">Find your next role.</h1>
        <p className="mt-3 text-sm leading-6 text-slate-500">Search open opportunities and find the team that’s right for you.</p>
      </div>
      <SearchBar
        values={values}
        onChange={(event) => setValues((current) => ({ ...current, job_type: "", [event.target.name]: event.target.value }))}
        onSubmit={submitSearch}
      />
      <div className="mt-8 flex flex-wrap gap-2">
        {jobTypes.map(({ label, value }) => (
          <button key={label} onClick={() => selectType(value)} className={`rounded-full px-4 py-2 text-xs font-bold transition ${filters.job_type === value ? "bg-slate-900 text-white" : "border border-slate-200 bg-white text-slate-600 hover:border-indigo-200 hover:text-indigo-600"}`}>
            {label}
          </button>
        ))}
        {(filters.search || filters.location || filters.job_type) && <button onClick={() => setSearchParams({})} className="rounded-full px-4 py-2 text-xs font-bold text-indigo-600 hover:bg-indigo-50">Clear filters</button>}
      </div>
      <div className="mb-4 mt-8 flex items-center justify-between">
        <h2 className="text-lg font-bold">{loading ? "Finding roles..." : `${count} ${count === 1 ? "role" : "roles"} found`}</h2>
      </div>
      <JobResults jobs={jobs} loading={loading} error={error} onRetry={() => setRetry((value) => value + 1)} />
    </section>
  );
}
