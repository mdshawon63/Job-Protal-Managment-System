const API_ROOT = import.meta.env.VITE_API_URL
  ? `${import.meta.env.VITE_API_URL}/api`
  : "/api";

async function request(path, options = {}) {
  const token = localStorage.getItem("jobsphere.access");
  const headers = new Headers(options.headers || {});
  if (options.body && !(options.body instanceof FormData)) {
    headers.set("Content-Type", "application/json");
  }
  if (token) headers.set("Authorization", `Bearer ${token}`);

  const response = await fetch(`${API_ROOT}${path}`, { ...options, headers });
  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    const message = Object.values(data)
      .flat()
      .map((item) => (typeof item === "string" ? item : ""))
      .filter(Boolean)[0];
    throw new Error(message || `Request failed (${response.status})`);
  }
  if (response.status === 204) return null;
  return response.json();
}

export async function fetchJobs(filters = {}) {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value) params.set(key, value);
  });
  const query = params.toString();
  return request(`/jobs/${query ? `?${query}` : ""}`);
}

export async function fetchJob(jobId) {
  return request(`/jobs/${jobId}/`);
}

export async function signIn(username, password) {
  return request("/token/", {
    method: "POST",
    body: JSON.stringify({ username, password }),
  });
}

export async function register(values) {
  return request("/auth/register/", {
    method: "POST",
    body: JSON.stringify(values),
  });
}

export async function applyToJob(job, coverLetter) {
  return request("/applications/", {
    method: "POST",
    body: JSON.stringify({ job, cover_letter: coverLetter }),
  });
}
