import { Routes, Route, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Home from "./pages/Home";
import Auth from "./pages/Auth";
import AddPost from "./pages/AddPost";
import { useAuth } from "./contexts/AuthContext";

function App() {
  const { user } = useAuth();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(false);
  }, []);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        Loading...
      </div>
    );
  }

  return (
    <Routes>
      <Route
        path="/"
        element={user ? <Home /> : <Navigate to="/auth" replace />}
      />
      <Route
        path="/auth"
        element={user ? <Navigate to="/" replace /> : <Auth />}
      />
      <Route
        path="/add-post"
        element={user ? <AddPost /> : <Navigate to="/auth" replace />}
      />
      <Route
        path="/edit-post/:id"
        element={user ? <AddPost /> : <Navigate to="/auth" replace />}
      />
    </Routes>
  );
}

export default App;
