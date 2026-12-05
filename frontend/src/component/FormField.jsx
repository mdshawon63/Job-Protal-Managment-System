export default function FormField({ label, ...props }) {
  return (
    <label className="block text-xs font-bold text-slate-700">
      {label}
      <input
        {...props}
        className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-3 text-sm font-medium outline-none transition placeholder:font-normal placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-50"
      />
    </label>
  );
}
