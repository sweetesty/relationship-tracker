export default function Button({ text, onClick }) {
  return (
    <button
      onClick={onClick}
      className="bg-white text-pink-600 px-4 py-2 rounded-lg font-semibold hover:bg-pink-200 transition"
    >
      {text}
    </button>
  );
}
