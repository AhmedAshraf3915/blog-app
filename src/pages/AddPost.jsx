import { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../contexts/AuthContext";

function AddPost() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { user } = useAuth();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    image: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const getPost = useCallback(async () => {
    if (!id) return;

    const res = await api.get(`/posts/${id}`);

    setFormData({
      title: res.data.title,
      description: res.data.description,
      image: res.data.image,
    });
  }, [id]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    getPost();
  }, [getPost]);

  const submitHandler = async (e) => {
    e.preventDefault();

    const postData = {
      ...formData,
      author: user.name,
      userEmail: user.email,
    };

    if (id) {
      await api.put(`/posts/${id}`, postData);
    } else {
      await api.post("/posts", postData);
    }

    navigate("/");
  };

  return (
    <main className="container-max min-h-screen py-10">
      <div className="mx-auto w-full max-w-3xl">
        <div className="mb-6">
          <p className="eyebrow mb-3">{id ? "Update story" : "New story"}</p>
          <h1 className="text-4xl font-bold tracking-tight text-[var(--primary)]">
            {id ? "Edit your post" : "Create a polished post"}
          </h1>
        </div>

        <div className="card">

        <form onSubmit={submitHandler} className="flex flex-col gap-4">
          <input
            type="text"
            name="title"
            placeholder="Title"
            value={formData.title}
            onChange={handleChange}
            className="field text-lg"
          />

          <textarea
            name="description"
            placeholder="Description"
            value={formData.description}
            onChange={handleChange}
            className="field h-48 resize-none text-lg leading-7"
          ></textarea>

          <input
            type="text"
            name="image"
            placeholder="Image URL"
            value={formData.image}
            onChange={handleChange}
            className="field text-lg"
          />

          <div className="mt-2 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="btn btn-secondary justify-center"
            >
              Cancel
            </button>
            <button type="submit" className="btn btn-primary justify-center">
              {id ? "Update Post" : "Add Post"}
            </button>
          </div>
        </form>
        </div>
      </div>
    </main>
  );
}

export default AddPost;
