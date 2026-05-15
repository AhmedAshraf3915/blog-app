import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import PostCard from "../components/PostCard";
import FloatingButton from "../components/FloatingButton";
import { useAuth } from "../contexts/AuthContext";
import api from "../services/api";

function Home() {
  const [posts, setPosts] = useState([]);
  const { user } = useAuth();

  const getPosts = async () => {
    const res = await api.get("/posts");
    setPosts(res.data);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    getPosts();
  }, []);

  return (
    <div className="max-w-6xl mx-auto py-10 px-5">
      <Navbar />

      <div className="flex flex-col gap-10">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} getPosts={getPosts} />
        ))}
      </div>

      {user && <FloatingButton />}
    </div>
  );
}

export default Home;
