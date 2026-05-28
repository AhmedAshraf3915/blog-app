import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import api from "../services/api";
import { useState } from "react";

function PostCard({ post, getPosts }) {
  const { user } = useAuth();
  const [deleting, setDeleting] = useState(false);
  const isOwner = !!(
    user?.email &&
    post?.userEmail &&
    user.email.toLowerCase().trim() === post.userEmail.toLowerCase().trim()
  );

  const removePost = async () => {
    if (!window.confirm("Delete this post? This action cannot be undone.")) {
      return;
    }

    try {
      setDeleting(true);
      await api.delete(`/posts/${post.id}`);
      getPosts();
    } catch {
      alert("Failed to delete post");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <article className="card flex h-full flex-col overflow-hidden p-0 hover-lift">
      <img
        src={post.image}
        alt={post.title || "Post image"}
        className="h-56 w-full object-cover"
        onError={(e) => {
          e.currentTarget.src = "/placeholder.png";
        }}
      />

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex items-center gap-2 text-sm muted">
          <span className="h-2 w-2 rounded-full bg-[var(--accent)]"></span>
          <span>{post.author}</span>
        </div>

        <h2 className="mb-3 text-2xl font-bold leading-tight text-[var(--primary)]">
          <Link to={`/posts/${post.id}`} className="hover:text-[var(--accent)]">
            {post.title}
          </Link>
        </h2>

        <p className="muted mb-6 line-clamp-3 text-base leading-7">
          {post.description}
        </p>

        <div className="mt-auto flex flex-col gap-3 border-t border-[var(--border)] pt-4 sm:flex-row sm:items-center sm:justify-between">
          <Link
            to={`/posts/${post.id}`}
            className="link-underline w-fit font-semibold text-[var(--primary)]"
          >
            Read more
          </Link>

          <div className="flex flex-wrap items-center gap-3">
            {isOwner && (
              <>
                <Link
                  to={`/edit-post/${post.id}`}
                  className="btn btn-secondary px-3 py-2 text-sm"
                >
                  Edit
                </Link>

                <button
                  onClick={removePost}
                  disabled={deleting}
                  className="btn btn-danger px-3 py-2 text-sm disabled:opacity-50"
                >
                  {deleting ? "Deleting..." : "Remove"}
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export default PostCard;
