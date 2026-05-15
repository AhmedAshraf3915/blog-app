import { Link } from "react-router-dom";

function FloatingButton() {
  return (
    <Link
      to="/add-post"
      className="fixed bottom-10 right-10 w-20 h-20 bg-black text-white rounded-full flex justify-center items-center text-6xl shadow-lg"
    >
      +
    </Link>
  );
}

export default FloatingButton;
