import { Link } from "react-router-dom";

function FloatingButton() {
  return (
    <Link
      to="/add-post"
      aria-label="Add new post"
      className="fixed bottom-6 right-6 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--accent)] text-3xl leading-none text-white shadow-2xl shadow-orange-900/20 transition hover:-translate-y-1 hover:bg-[#a96425] sm:bottom-8 sm:right-8 sm:h-16 sm:w-16"
    >
      <span className="sr-only">Add</span>+
    </Link>
  );
}

export default FloatingButton;
