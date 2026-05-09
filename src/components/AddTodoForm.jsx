import { useState } from "react";

function AddTodoForm({ onAdd }) {
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!content || !category) {
      alert("Please write a task and choose a category!");
      return;
    }
    onAdd({
      content,
      category,
      done: false,
      createdAt: new Date().getTime(),
    });
    setContent("");
    setCategory("");
  }

  return (
    <form onSubmit={handleSubmit} className="mb-6">
      <div className="flex gap-2 mb-3">
        <input
          type="text"
          value={content}
          placeholder="Add a task..."
          onChange={(e) => setContent(e.target.value)}
          className="flex-1 bg-zinc-700 text-white placeholder-zinc-400 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-violet-400 transition"
        />
        <button
          type="submit"
          className="bg-violet-500 hover:bg-violet-600 active:scale-95 text-white px-4 py-2 rounded-lg font-medium transition-all"
        >
          Add
        </button>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {["personal", "work"].map((cat) => (
          <label
            key={cat}
            className={`flex items-center justify-center gap-2 p-3 rounded-xl border-2 cursor-pointer transition-all ${
              category === cat
                ? cat === "personal"
                  ? "border-rose-400 bg-rose-400/10 text-rose-300"
                  : "border-violet-400 bg-violet-400/10 text-violet-300"
                : "border-zinc-600 text-zinc-400 hover:border-zinc-400"
            }`}
          >
            <input
              type="radio"
              name="category"
              value={cat}
              checked={category === cat}
              onChange={(e) => setCategory(e.target.value)}
              className="hidden"
            />
            {cat === "personal" ? "👤" : "💼"}{" "}
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </label>
        ))}
      </div>
    </form>
  );
}

export default AddTodoForm;
