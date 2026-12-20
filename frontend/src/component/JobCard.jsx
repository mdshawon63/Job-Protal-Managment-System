import { ArrowUpRight, Clock3, MapPin } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";

const typeLabels = {
  full_time: "Full-time",
  part_time: "Part-time",
  contract: "Contract",
  internship: "Internship",
  remote: "Remote",
};

const companyColors = [
  "bg-violet-100 text-violet-700",
  "bg-sky-100 text-sky-700",
  "bg-amber-100 text-amber-700",
  "bg-emerald-100 text-emerald-700",
];

export function JobCard({ job, index = 0 }) {
  const reduceMotion = useReducedMotion();
  const company = job.company_name || "Great company";
  const type = typeLabels[job.job_type] || job.job_type || "Full-time";

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: reduceMotion ? 0 : -4 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: reduceMotion ? 0 : 0.4, delay: reduceMotion ? 0 : index * 0.06, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link
        to={`/jobs/${job.id}`}
        className="group relative flex min-h-[205px] min-w-0 flex-col rounded-2xl border border-slate-200/80 bg-white p-5 text-left shadow-[0_2px_8px_rgba(15,23,42,.02)] transition duration-200 hover:border-indigo-200 hover:shadow-[0_16px_38px_-22px_rgba(79,70,229,.32)] sm:p-6"
      >
        <div className="flex items-start justify-between gap-4">
          <div className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl text-sm font-extrabold ${companyColors[index % companyColors.length]}`}>
            {company.slice(0, 1).toUpperCase()}
          </div>
          <span className="rounded-full bg-slate-100 px-3 py-1.5 text-[10px] font-bold text-slate-600">{type}</span>
        </div>
        <h3 className="mt-4 break-words text-lg font-bold tracking-tight group-hover:text-indigo-700">{job.title}</h3>
        <p className="mt-1 break-words text-sm font-medium text-slate-500">{company}</p>
        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-5 text-xs text-slate-500">
          <span className="flex items-center gap-1.5"><MapPin size={14} />{job.location || "Flexible"}</span>
          <span className="flex items-center gap-1.5"><Clock3 size={14} />{job.experience_level ? `${job.experience_level} level` : "New listing"}</span>
          <span className="ml-auto flex items-center gap-1 font-bold text-indigo-600">Details <ArrowUpRight size={14} /></span>
        </div>
      </Link>
    </motion.div>
  );
}

export function JobGrid({ jobs }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {jobs.map((job, index) => <JobCard key={job.id} job={job} index={index} />)}
    </div>
  );
}
