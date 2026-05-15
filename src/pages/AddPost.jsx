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
    <div className="min-h-screen flex justify-center items-center px-5">
      <div className="border-2 border-gray-300 rounded-2xl p-10 w-[700px] bg-white">
        <h1 className="text-6xl font-bold text-center mb-10">
          {id ? "Edit Post" : "New Post"}
        </h1>

        <form onSubmit={submitHandler} className="flex flex-col gap-6">
          <input
            type="text"
            name="title"
            placeholder="Title"
            value={formData.title}
            onChange={handleChange}
            className="border-2 border-gray-300 p-4 rounded-xl text-2xl"
          />

          <textarea
            name="description"
            placeholder="Description"
            value={formData.description}
            onChange={handleChange}
            className="border-2 border-gray-300 p-4 rounded-xl text-2xl h-40 resize-none"
          ></textarea>

          <input
            type="text"
            name="image"
            placeholder="Image URL"
            value={formData.image}
            onChange={handleChange}
            className="border-2 border-gray-300 p-4 rounded-xl text-2xl"
          />

          <button
            type="submit"
            className="bg-gray-200 text-3xl font-bold py-3 rounded-xl mt-6"
          >
            {id ? "Update Post" : "Add Post"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddPost;
