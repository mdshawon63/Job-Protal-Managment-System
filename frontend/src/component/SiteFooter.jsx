import { BriefcaseBusiness } from "lucide-react";
import { Link } from "react-router-dom";

export default function SiteFooter() {
  return (
    <footer id="resources" className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-7 px-5 py-9 sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <div>
          <Link to="/" className="flex items-center gap-2 font-extrabold">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-indigo-600 text-white"><BriefcaseBusiness size={16} /></span>
            jobsphere
          </Link>
          <p className="mt-2 text-xs text-slate-400">Make room for what’s next.</p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-3 text-xs font-semibold text-slate-500">
          <Link to="/jobs" className="hover:text-indigo-600">Browse jobs</Link>
          <Link to="/register?role=recruiter" className="hover:text-indigo-600">For employers</Link>
          <Link to="/register" className="hover:text-indigo-600">Create an account</Link>
        </div>
        <p className="text-xs text-slate-400">© 2026 JobSphere. Built for your next chapter.</p>
      </div>
    </footer>
  );
}
