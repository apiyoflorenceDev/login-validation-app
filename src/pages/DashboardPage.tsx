
import {
  Navigate,
  useNavigate,
} from "react-router-dom";

function DashboardPage() {
  const navigate = useNavigate();

  const authToken =
    localStorage.getItem("authToken");

  const storedUser =
    localStorage.getItem("authUser");

  /**
   * Prevent unauthenticated users from
   * accessing the dashboard.
   */
  if (!authToken) {
    return (
      <Navigate
        to="/login"
        replace
      />
    );
  }

  const user = storedUser
    ? JSON.parse(storedUser)
    : {
        name: "User",
        email: "",
      };

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("authUser");

    navigate("/login");
  };

  return (
    <main className="min-h-screen bg-slate-50">

      {/* Navigation */}
      <nav className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 font-bold text-white">
              A
            </div>

            <span className="font-bold tracking-tight text-slate-900">
              AuthFlow
            </span>
          </div>

          {/* User Actions */}
          <button
            type="button"
            onClick={handleLogout}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Sign out
          </button>
        </div>
      </nav>

      {/* Dashboard Content */}
      <div className="mx-auto max-w-7xl px-6 py-12">

        {/* Welcome */}
        <div className="mb-10">
          <p className="text-sm font-medium text-indigo-600">
            Dashboard
          </p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
            Welcome back, {user.name}
          </h1>

          <p className="mt-2 text-slate-500">
            You have successfully signed in to your
            AuthFlow account.
          </p>
        </div>

        {/* Account Card */}
        <div className="max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

          <h2 className="text-lg font-semibold text-slate-900">
            Account information
          </h2>

          <div className="mt-6 space-y-4">

            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                Name
              </p>

              <p className="mt-1 text-sm text-slate-700">
                {user.name}
              </p>
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                Email
              </p>

              <p className="mt-1 text-sm text-slate-700">
                {user.email}
              </p>
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                Sign-in provider
              </p>

              <p className="mt-1 text-sm text-slate-700">
                {user.provider || "Email and password"}
              </p>
            </div>

          </div>
        </div>
      </div>
    </main>
  );
}

export default DashboardPage;

