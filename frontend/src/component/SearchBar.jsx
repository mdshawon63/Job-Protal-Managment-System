import { ArrowRight, MapPin, Search } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

export default function SearchBar({ values, onChange, onSubmit }) {
  const reduceMotion = useReducedMotion();

  return (
    <form
      className="flex flex-col gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-[0_16px_50px_-25px_rgba(54,63,121,.32)] sm:flex-row sm:items-center"
      onSubmit={onSubmit}
    >
      <label className="flex min-w-0 flex-1 items-center gap-3 px-3 py-2.5">
        <Search size={19} className="shrink-0 text-slate-400" />
        <input name="search" value={values.search} onChange={onChange} placeholder="Job title, keyword or company" className="min-w-0 w-full bg-transparent text-sm outline-none placeholder:text-slate-400" />
      </label>
      <span className="hidden h-8 w-px bg-slate-200 sm:block" />
      <label className="flex min-w-0 flex-1 items-center gap-3 px-3 py-2.5">
        <MapPin size={19} className="shrink-0 text-slate-400" />
        <input name="location" value={values.location} onChange={onChange} placeholder="City or remote" className="min-w-0 w-full bg-transparent text-sm outline-none placeholder:text-slate-400" />
      </label>
      <motion.button
        type="submit"
        whileHover={reduceMotion ? undefined : { y: -2 }}
        whileTap={reduceMotion ? undefined : { scale: 0.98 }}
        className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-indigo-700"
      >
        Search jobs <ArrowRight size={16} />
      </motion.button>
    </form>
  );
}
