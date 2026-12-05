import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-5 text-center">
      <p className="text-sm font-extrabold tracking-widest text-indigo-600">404</p>
      <h1 className="mt-3 text-3xl font-extrabold">We couldn’t find that page.</h1>
      <p className="mt-2 text-sm text-slate-500">The link may be out of date or the page may have moved.</p>
      <Link to="/" className="mt-6 rounded-full bg-indigo-600 px-5 py-3 text-sm font-bold text-white hover:bg-indigo-700">Back to home</Link>
    </section>
  );
}
