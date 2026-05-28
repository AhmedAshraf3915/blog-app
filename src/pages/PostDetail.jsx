import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import api from "../services/api";
import { useAuth } from "../contexts/AuthContext";

function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const isOwner = !!(
    user?.email &&
    post?.userEmail &&
    user.email.toLowerCase().trim() === post.userEmail.toLowerCase().trim()
  );

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const res = await api.get(`/posts/${id}`);
        setPost(res.data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load post");
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this post?")) return;

    try {
      await api.delete(`/posts/${id}`);
      navigate("/");
    } catch {
      setError("Failed to delete post");
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center text-[var(--primary)]">
        Loading...
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center text-red-600">
        {error}
      </div>
    );
  }

  if (!post) {
    return (
      <div className="flex min-h-screen items-center justify-center text-[var(--primary)]">
        Post not found
      </div>
    );
  }

  return (
    <main className="container-max py-8 sm:py-10">
      <Navbar />

      <article className="mx-auto max-w-4xl overflow-hidden rounded-lg border border-[var(--border)] bg-white shadow-2xl shadow-emerald-950/10">
        <img
          src={post.image}
          alt={post.title || "Post image"}
          className="h-72 w-full object-cover sm:h-96"
          onError={(e) => {
            e.currentTarget.src = "/placeholder.png";
          }}
        />

        <div className="p-6 sm:p-8">
          <p className="eyebrow mb-3">{post.author}</p>
          <h1 className="mb-6 text-4xl font-bold leading-tight tracking-tight text-[var(--primary)] sm:text-5xl">
            {post.title}
          </h1>

          <p className="mb-8 whitespace-pre-line text-xl leading-9 text-slate-700">
            {post.description}
          </p>

          <div className="flex flex-col gap-4 border-t border-[var(--border)] pt-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="muted text-sm">Written by {post.author}</div>

            <div className="flex flex-wrap gap-3">
              <Link to="/" className="btn btn-secondary">
                Back
              </Link>
              {isOwner && (
                <>
                  <Link to={`/edit-post/${post.id}`} className="btn btn-primary">
                    Edit
                  </Link>
                  <button onClick={handleDelete} className="btn btn-danger">
                    Delete
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </article>
    </main>
  );
}

export default PostDetail;
