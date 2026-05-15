import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import api from "../services/api";

function PostCard({ post, getPosts }) {
  const { user } = useAuth();

  const removePost = async () => {
    await api.delete(`/posts/${post.id}`);
    getPosts();
  };

  return (
    <div className="border-2 border-gray-300 rounded-2xl p-8 flex gap-10 bg-white">
      <img
        src={post.image}
        alt=""
        className="w-52 h-52 object-cover rounded-lg"
      />

      <div className="flex-1">
        <h2 className="text-5xl font-bold mb-5">{post.title}</h2>

        <div className="w-full h-[2px] bg-gray-300 mb-6"></div>

        <p className="text-3xl text-gray-600 mb-5">{post.description}</p>

        <h3 className="text-2xl text-gray-500 mb-6">✍️ {post.author}</h3>

        {user?.email === post.userEmail && (
          <div className="flex gap-4">
            <Link
              to={`/edit-post/${post.id}`}
              className="bg-blue-500 text-white px-5 py-2 rounded-lg"
            >
              Edit
            </Link>

            <button
              onClick={removePost}
              className="bg-red-500 text-white px-5 py-2 rounded-lg"
            >
              Remove
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default PostCard;
