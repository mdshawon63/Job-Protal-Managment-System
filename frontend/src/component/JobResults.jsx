import { Search } from "lucide-react";
import { JobGrid } from "./JobCard.jsx";

export default function JobResults({ jobs, loading, error, onRetry }) {
  if (loading) {
    return <div className="grid gap-4 md:grid-cols-2"><div className="h-52 animate-pulse rounded-2xl bg-slate-200/70" /><div className="h-52 animate-pulse rounded-2xl bg-slate-200/70" /></div>;
  }
  if (error) {
    return (
      <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-sm text-rose-700">
        <p className="font-bold">We couldn’t load the latest roles.</p>
        <p className="mt-1">{error}</p>
        <button onClick={onRetry} className="mt-3 font-bold underline">Try again</button>
      </div>
    );
  }
  if (jobs.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
        <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-indigo-50 text-indigo-600"><Search size={21} /></div>
        <h3 className="mt-4 text-lg font-bold">No matching roles yet</h3>
        <p className="mt-1 text-sm text-slate-500">Try another title or location and we’ll keep looking.</p>
      </div>
    );
  }
  return <JobGrid jobs={jobs} />;
}
