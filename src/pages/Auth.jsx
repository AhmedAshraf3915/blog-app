import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import api from "../services/api";

function Auth() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [isLogin, setIsLogin] = useState(true);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [validationError, setValidationError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    setValidationError("");

    // client-side validation
    if (
      !formData.email ||
      !/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(formData.email)
    ) {
      setValidationError("Please enter a valid email address.");
      setLoading(false);
      return;
    }
    if (!formData.password || formData.password.length < 6) {
      setValidationError("Password must be at least 6 characters.");
      setLoading(false);
      return;
    }
    if (!isLogin && !formData.name) {
      setValidationError("Please enter your name.");
      setLoading(false);
      return;
    }

    try {
      const endpoint = isLogin ? "/login" : "/register";
      const payload = isLogin
        ? { email: formData.email, password: formData.password }
        : formData;

      const res = await api.post(endpoint, payload);

      login(res.data.user);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center px-5 py-12">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-lg border border-[var(--border)] bg-white shadow-2xl shadow-emerald-950/10 md:grid-cols-[1fr_1.05fr]">
        <section className="flex min-h-72 flex-col justify-between bg-[var(--primary)] p-8 text-white md:p-10">
          <div>
            <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-lg bg-white/10 text-2xl font-bold">
              B
            </div>
            <p className="text-sm font-semibold uppercase">Blog</p>
            <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight">
              A focused place for thoughtful writing.
            </h1>
          </div>
          <p className="mt-8 max-w-sm text-sm leading-6 text-white/70">
            Sign in to publish, edit, and manage your posts with a cleaner workspace.
          </p>
        </section>

        <section className="p-6 sm:p-8 md:p-10">
          <p className="eyebrow mb-3">{isLogin ? "Welcome back" : "Create account"}</p>
          <h2 className="mb-6 text-3xl font-bold tracking-tight text-[var(--primary)]">
            {isLogin ? "Login to continue" : "Register your profile"}
          </h2>

        {error && (
          <div className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-red-700">
            {error}
          </div>
        )}

        {validationError && (
          <div className="mb-6 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-amber-800">
            {validationError}
          </div>
        )}

        <form onSubmit={submitHandler} className="flex flex-col gap-4">
          {!isLogin && (
            <input
              type="text"
              name="name"
              placeholder="Name"
              autoComplete="name"
              value={formData.name}
              className="field"
              onChange={handleChange}
              required
            />
          )}

          <input
            type="email"
            name="email"
            placeholder="Email"
            autoComplete="email"
            value={formData.email}
            className="field"
            onChange={handleChange}
            required
          />

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              autoComplete={isLogin ? "current-password" : "new-password"}
              value={formData.password}
              className="field pr-16"
              onChange={handleChange}
              required
            />

            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-semibold text-[var(--primary)]"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          <button type="submit" disabled={loading} className="btn btn-primary justify-center py-3 disabled:opacity-60">
            {loading ? "Loading..." : isLogin ? "Login" : "Register"}
          </button>
        </form>

        <button
          onClick={() => {
            setIsLogin(!isLogin);
            setError("");
            setFormData({ name: "", email: "", password: "" });
          }}
          className="mt-8 w-full border-t border-[var(--border)] pt-6 text-center font-semibold text-[var(--accent)] hover:text-[#a96425]"
        >
          {isLogin
            ? "Don't have an account? Register here"
            : "Already have an account? Login here"}
        </button>
        </section>
      </div>
    </main>
  );
}

export default Auth;
