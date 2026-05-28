import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/auth");
  };

  return (
    <header className="mb-8">
      <div className="card flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[var(--primary)] text-2xl font-bold text-white shadow-lg shadow-emerald-950/10">
            B
          </div>
          <div>
            <Link to="/" className="text-3xl font-bold tracking-tight text-[var(--primary)]">
              Blog
            </Link>
            <p className="muted text-sm">Stories, ideas, and notes</p>
          </div>
        </div>

        <div className="w-full sm:w-auto">
          {user ? (
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
              <div className="text-left sm:text-right">
                <div className="text-base font-semibold text-[var(--primary)]">{user.name}</div>
                <div className="muted text-sm">{user.email}</div>
              </div>
              <button
                onClick={handleLogout}
                aria-label="Logout"
                className="btn btn-secondary justify-center"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link to="/auth" className="btn btn-primary justify-center">
              Login / Register
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}

export default Navbar;
