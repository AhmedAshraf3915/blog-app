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
    <main className="container-max py-8 sm:py-10">
      <Navbar />

      <section className="mb-8 rounded-lg border border-[var(--border)] bg-white/70 px-6 py-8 shadow-sm backdrop-blur sm:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow mb-3">Latest posts</p>
            <h2 className="text-4xl font-bold tracking-tight text-[var(--primary)] sm:text-5xl">
              Read what the community is writing
            </h2>
            <p className="muted mt-4 max-w-2xl text-lg">
              Fresh perspectives, practical notes, and personal stories in one clean feed.
            </p>
          </div>

          <div className="rounded-lg bg-[var(--primary-soft)] px-4 py-3 text-sm font-semibold text-[var(--primary)]">
            {posts.length} {posts.length === 1 ? "post" : "posts"}
          </div>
        </div>
      </section>

      {posts.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} getPosts={getPosts} />
          ))}
        </div>
      ) : (
        <div className="card py-14 text-center">
          <h3 className="text-2xl font-bold text-[var(--primary)]">No posts yet</h3>
          <p className="muted mt-2">Start the collection with the floating add button.</p>
        </div>
      )}

      {user && <FloatingButton />}
    </main>
  );
}

export default Home;
