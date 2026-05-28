import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Auth from "./pages/Auth";
import AddPost from "./pages/AddPost";
import PostDetail from "./pages/PostDetail";
import { useAuth } from "./contexts/AuthContext";

function App() {
  const { user } = useAuth();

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
      <Route
        path="/posts/:id"
        element={user ? <PostDetail /> : <Navigate to="/auth" replace />}
      />
    </Routes>
  );
}

export default App;
