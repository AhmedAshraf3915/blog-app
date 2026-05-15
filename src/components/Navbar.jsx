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
    <div className="flex justify-between items-center mb-10">
      <h1 className="text-6xl font-bold">Blog</h1>

      {user ? (
        <div className="flex items-center gap-8">
          <h2 className="text-3xl font-semibold">Hi {user.name}</h2>
          <button
            onClick={handleLogout}
            className="border-2 border-red-500 text-red-500 px-6 py-2 rounded-lg text-xl font-semibold hover:bg-red-500 hover:text-white transition"
          >
            Logout
          </button>
        </div>
      ) : (
        <Link
          to="/auth"
          className="border-2 border-gray-400 px-8 py-4 rounded-xl text-3xl font-semibold"
        >
          Login/Register
        </Link>
      )}
    </div>
  );
}

export default Navbar;
