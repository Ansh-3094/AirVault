import { useState } from "react";
import Button from "../components/ui/Button.jsx";
import Input from "../components/ui/Input.jsx";

function AuthWorkspace({ auth, isAdmin, onAuthenticate, onLogout }) {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:4000";
      const response = await fetch(
        `${apiUrl}/api/auth/${mode === "register" ? "register" : "login"}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        },
      );
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Authentication failed.");
      }
      if (isAdmin && result.user.role !== "admin") {
        throw new Error("This account does not have admin access.");
      }

      onAuthenticate(result);
      setPassword("");
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsLoading(false);
    }
  }

  if (auth) {
    const canAccess = !isAdmin || auth.user.role === "admin";
    return (
      <main className="mx-auto max-w-3xl px-5 py-14 sm:px-8 lg:py-20">
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <h1 className="text-2xl font-semibold text-slate-950">
            {canAccess
              ? isAdmin
                ? "Web admin"
                : "User panel"
              : "Admin access required"}
          </h1>
          <p className="mt-3 text-slate-600">
            {canAccess
              ? `Signed in as ${auth.user.email}.`
              : "Sign in with an admin account to access this workspace."}
          </p>
          <Button className="mt-6" onClick={onLogout} variant="outline">
            Sign out
          </Button>
        </section>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-lg px-5 py-14 sm:px-8 lg:py-20">
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h1 className="text-2xl font-semibold text-slate-950">
          {isAdmin
            ? "Web admin sign in"
            : mode === "register"
              ? "Create your account"
              : "User panel sign in"}
        </h1>
        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          <Input
            autoComplete="email"
            label="Email"
            onChange={(event) => setEmail(event.target.value)}
            required
            type="email"
            value={email}
          />
          <Input
            autoComplete={mode === "register" ? "new-password" : "current-password"}
            label="Password"
            onChange={(event) => setPassword(event.target.value)}
            required
            type="password"
            value={password}
          />
          {error && (
            <p aria-live="polite" className="text-sm text-rose-700">
              {error}
            </p>
          )}
          <Button className="w-full" loading={isLoading} type="submit">
            {mode === "register" ? "Register" : "Sign in"}
          </Button>
        </form>
        {!isAdmin && (
          <button
            className="mt-5 text-sm font-semibold text-sky-800 underline"
            onClick={() => {
              setError("");
              setMode(mode === "register" ? "login" : "register");
            }}
            type="button"
          >
            {mode === "register" ? "Already registered? Sign in" : "Create account"}
          </button>
        )}
      </section>
    </main>
  );
}

export default AuthWorkspace;
