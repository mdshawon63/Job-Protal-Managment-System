import { useState } from "react";
import { ArrowRight, BriefcaseBusiness } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { register, signIn as requestSignIn } from "../api.js";
import { useAuth } from "./AuthContext.jsx";
import FormField from "./FormField.jsx";

export default function AuthForm({ mode }) {
  const isRegister = mode === "register";
  const [searchParams] = useSearchParams();
  const [values, setValues] = useState({
    username: "",
    email: "",
    password: "",
    first_name: "",
    last_name: "",
    role: searchParams.get("role") === "recruiter" ? "recruiter" : "candidate",
  });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const { signIn } = useAuth();
  const reduceMotion = useReducedMotion();
  const location = useLocation();
  const navigate = useNavigate();

  function update(event) {
    setValues((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function submit(event) {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      if (isRegister) await register(values);
      const tokens = await requestSignIn(values.username, values.password);
      signIn(tokens, values.username, isRegister ? values.role : undefined);
      const destination = location.state?.from;
      navigate(destination ? `${destination.pathname}${destination.search || ""}` : "/jobs", { replace: true });
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="mx-auto flex min-h-[72vh] max-w-[1240px] items-center justify-center px-5 py-12">
      <motion.div
        className="w-full max-w-[480px] rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9"
        initial={reduceMotion ? false : { opacity: 0, y: 16, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: reduceMotion ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="grid h-11 w-11 place-items-center rounded-xl bg-indigo-50 text-indigo-600"><BriefcaseBusiness size={20} /></span>
        <h1 className="mt-4 text-2xl font-extrabold tracking-tight">{isRegister ? "Find your next chapter" : "Welcome back"}</h1>
        <p className="mt-1 text-sm text-slate-500">{isRegister ? "Create your free JobSphere account." : "Sign in to pick up where you left off."}</p>
        <form onSubmit={submit} className="mt-6 space-y-3">
          {isRegister && (
            <>
              <div className="grid grid-cols-1 gap-3 min-[400px]:grid-cols-2">
                <FormField name="first_name" label="First name" value={values.first_name} onChange={update} required />
                <FormField name="last_name" label="Last name" value={values.last_name} onChange={update} required />
              </div>
              <FormField name="email" label="Email address" type="email" value={values.email} onChange={update} required />
              <label className="block text-xs font-bold text-slate-700">I’m joining as
                <select name="role" value={values.role} onChange={update} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm font-medium outline-none focus:border-indigo-400">
                  <option value="candidate">Candidate looking for a role</option>
                  <option value="recruiter">Recruiter hiring talent</option>
                </select>
              </label>
            </>
          )}
          <FormField name="username" label="Username" autoComplete="username" value={values.username} onChange={update} required />
          <FormField name="password" label="Password" type="password" autoComplete={isRegister ? "new-password" : "current-password"} value={values.password} onChange={update} required minLength={8} />
          {error && <p role="alert" className="break-words rounded-xl bg-rose-50 px-3 py-2.5 text-sm text-rose-700">{error}</p>}
          <button disabled={busy} className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-indigo-700 disabled:opacity-60">
            {busy ? "One moment..." : isRegister ? "Create account" : "Sign in"} <ArrowRight size={15} />
          </button>
        </form>
        <p className="mt-5 text-center text-sm text-slate-500">
          {isRegister ? "Already have an account?" : "New to JobSphere?"}{" "}
          <Link to={isRegister ? "/login" : "/register"} className="font-bold text-indigo-600 hover:underline">{isRegister ? "Sign in" : "Create an account"}</Link>
        </p>
      </motion.div>
    </section>
  );
}
