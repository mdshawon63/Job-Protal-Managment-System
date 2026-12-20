import { useState } from "react";
import { BriefcaseBusiness, Menu, X } from "lucide-react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "./AuthContext.jsx";

const navClass = ({ isActive }) =>
  `transition hover:text-indigo-600 ${isActive ? "text-indigo-600" : "text-slate-600"}`;

export default function SiteHeader() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  function logout() {
    signOut();
    setMobileMenu(false);
    navigate("/");
  }

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-[1240px] items-center justify-between px-5 lg:px-8">
        <Link to="/" className="flex items-center gap-2.5" aria-label="JobSphere home">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-200"><BriefcaseBusiness size={19} /></span>
          <span className="text-[19px] font-extrabold tracking-tight">job<span className="text-indigo-600">sphere</span></span>
        </Link>
        <nav id="primary-navigation" className={`${mobileMenu ? "absolute inset-x-0 top-[76px] flex flex-col border-b bg-white p-5 shadow-lg" : "hidden"} gap-7 text-sm font-medium md:static md:flex md:flex-row md:border-0 md:bg-transparent md:p-0 md:shadow-none`}>
          <NavLink to="/jobs" className={navClass} onClick={() => setMobileMenu(false)}>Find jobs</NavLink>
          <NavLink to="/register?role=recruiter" className={navClass} onClick={() => setMobileMenu(false)}>For employers</NavLink>
          <div className="flex items-center gap-3 md:hidden">
            {user ? (
              <button onClick={logout} className="rounded-full border border-slate-200 px-5 py-2.5 text-sm font-semibold">Log out</button>
            ) : (
              <>
                <Link to="/login" onClick={() => setMobileMenu(false)} className="px-3 py-2 font-semibold">Log in</Link>
                <Link to="/register" onClick={() => setMobileMenu(false)} className="rounded-full bg-indigo-600 px-4 py-2.5 font-semibold text-white">Create account</Link>
              </>
            )}
          </div>
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <>
              <span className="text-sm font-semibold text-slate-700">Hi, {user.username}</span>
              <button onClick={logout} className="rounded-full border border-slate-200 px-5 py-2.5 text-sm font-semibold transition hover:border-indigo-300 hover:text-indigo-600">Log out</button>
            </>
          ) : (
            <>
              <Link to="/login" className="px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:text-indigo-600">Log in</Link>
              <Link to="/register" className="rounded-full bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-200 transition hover:bg-indigo-700">Create account</Link>
            </>
          )}
        </div>
        <button className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 md:hidden" onClick={() => setMobileMenu((open) => !open)} aria-label="Toggle menu" aria-expanded={mobileMenu} aria-controls="primary-navigation">
          {mobileMenu ? <X size={19} /> : <Menu size={19} />}
        </button>
      </div>
    </header>
  );
}
