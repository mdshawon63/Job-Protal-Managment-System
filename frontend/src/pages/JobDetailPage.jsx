import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, BriefcaseBusiness, MapPin } from "lucide-react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { applyToJob, fetchJob } from "../api.js";
import { useAuth } from "../component/AuthContext.jsx";
import Reveal from "../component/Reveal.jsx";

const typeLabels = {
  full_time: "Full-time",
  part_time: "Part-time",
  contract: "Contract",
  internship: "Internship",
  remote: "Remote",
};

export default function JobDetailPage() {
  const { jobId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [coverLetter, setCoverLetter] = useState("");
  const [applying, setApplying] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");
    fetchJob(jobId)
      .then((data) => { if (active) setJob(data); })
      .catch((requestError) => { if (active) setError(requestError.message); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [jobId]);

  async function submitApplication(event) {
    event.preventDefault();
    if (!user) {
      navigate("/login", { state: { from: location } });
      return;
    }
    if (user.role !== "candidate") {
      setMessage("Applications can only be submitted from a candidate account.");
      return;
    }
    setApplying(true);
    setMessage("");
    try {
      await applyToJob(job.id, coverLetter);
      setMessage("Your application has been sent. Good luck!");
    } catch (requestError) {
      setMessage(requestError.message);
    } finally {
      setApplying(false);
    }
  }

  if (loading) return <div className="mx-auto min-h-[70vh] max-w-4xl px-5 py-16"><div className="h-72 animate-pulse rounded-3xl bg-slate-200/70" /></div>;
  if (error || !job) {
    return (
      <section className="mx-auto min-h-[70vh] max-w-4xl px-5 py-16">
        <Link to="/jobs" className="inline-flex items-center gap-2 text-sm font-bold text-indigo-600"><ArrowLeft size={16} /> Back to jobs</Link>
        <div className="mt-8 rounded-2xl border border-rose-200 bg-rose-50 p-6 text-sm text-rose-700">{error || "This job could not be found."}</div>
      </section>
    );
  }

  return (
    <section className="mx-auto min-h-[70vh] max-w-[1040px] px-5 py-10 lg:px-8 lg:py-14">
      <Link to="/jobs" className="inline-flex items-center gap-2 text-sm font-bold text-indigo-600"><ArrowLeft size={16} /> Back to jobs</Link>
      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1fr_340px]">
        <Reveal>
          <article className="min-w-0 rounded-3xl border border-slate-200 bg-white p-6 sm:p-9">
          <div className="flex items-start gap-4">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-indigo-50 text-indigo-600"><BriefcaseBusiness size={23} /></span>
            <div className="min-w-0"><p className="text-xs font-extrabold tracking-widest text-indigo-600">OPEN POSITION</p><h1 className="mt-2 break-words text-2xl font-extrabold tracking-tight sm:text-3xl">{job.title}</h1><p className="mt-2 break-words text-sm font-semibold text-slate-500">{job.company_name || "Great company"}</p></div>
          </div>
          <div className="my-6 flex flex-wrap gap-2">
            <span className="rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-700">{typeLabels[job.job_type] || job.job_type}</span>
            {job.experience_level && <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-600">{job.experience_level} level</span>}
            <span className="flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-600"><MapPin size={13} />{job.location}</span>
          </div>
          <JobDescription title="About the role" content={job.description} />
          {job.responsibilities && <JobDescription title="What you’ll do" content={job.responsibilities} />}
          {job.requirements && <JobDescription title="What you bring" content={job.requirements} />}
          {job.skills && <JobDescription title="Skills" content={job.skills} />}
          </article>
        </Reveal>
        <Reveal delay={0.1}>
          <aside className="rounded-3xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-extrabold">Interested in this role?</h2>
          <p className="mt-2 text-sm leading-6 text-slate-500">Send your application to the hiring team.</p>
          <form onSubmit={submitApplication} className="mt-5">
            <label className="block text-xs font-bold text-slate-700">A short note <span className="font-normal text-slate-400">(optional)</span>
              <textarea value={coverLetter} onChange={(event) => setCoverLetter(event.target.value)} rows="5" placeholder="Tell them what makes this role exciting for you..." className="mt-2 w-full resize-y rounded-xl border border-slate-200 p-3 text-sm font-normal outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-50" />
            </label>
            {message && <p role="status" className="mt-3 rounded-xl bg-indigo-50 px-3 py-2.5 text-sm text-indigo-700">{message}</p>}
            <button disabled={applying} className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-indigo-700 disabled:opacity-60">
              {applying ? "Sending..." : "Apply for this job"} <ArrowRight size={16} />
            </button>
          </form>
          </aside>
        </Reveal>
      </div>
    </section>
  );
}

function JobDescription({ title, content }) {
  return <section className="mt-7 text-sm leading-7 text-slate-600"><h2 className="mb-2 text-base font-bold text-slate-900">{title}</h2><p className="break-words whitespace-pre-line">{content}</p></section>;
}
