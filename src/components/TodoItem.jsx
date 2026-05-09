import { useState } from "react";

function TodoItem({ todo, onDelete, onToggle, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(todo.content);

  function handleEditSubmit(e) {
    e.preventDefault();
    onEdit(todo.createdAt, editValue);
    setIsEditing(false);
  }

  const isPersonal = todo.category === "personal";

  return (
    <div
      className={`flex items-center gap-3 p-3 rounded-xl mb-2 bg-zinc-700/50 border border-zinc-600`}
    >
      <button
        onClick={() => onToggle(todo.createdAt)}
        className={`w-6 h-6 rounded-full border-2 flex-shrink-0 transition-all ${
          todo.done
            ? isPersonal
              ? "bg-rose-400 border-rose-400"
              : "bg-violet-400 border-violet-400"
            : isPersonal
              ? "border-rose-400"
              : "border-violet-400"
        }`}
      />

      <div className="flex-1 min-w-0">
        {isEditing ? (
          <form onSubmit={handleEditSubmit}>
            <input
              type="text"
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              autoFocus
              className="w-full bg-zinc-600 text-white rounded px-2 py-1 outline-none focus:ring-2 focus:ring-violet-400"
            />
          </form>
        ) : (
          <span
            className={`text-sm ${todo.done ? "line-through text-zinc-500" : "text-zinc-100"}`}
          >
            {todo.content}
          </span>
        )}
      </div>

      <span
        className={`text-xs px-2 py-1 rounded-full flex-shrink-0 ${
          isPersonal
            ? "bg-rose-400/20 text-rose-300"
            : "bg-violet-400/20 text-violet-300"
        }`}
      >
        {todo.category}
      </span>

      {!todo.done && (
        <button
          onClick={() => setIsEditing(!isEditing)}
          className="text-zinc-400 hover:text-yellow-300 text-xs transition-colors"
        >
          {isEditing ? "cancel" : "edit"}
        </button>
      )}

      <button
        onClick={() => onDelete(todo.createdAt)}
        className="text-zinc-400 hover:text-rose-400 text-xs transition-colors"
      >
        del
      </button>
    </div>
  );
}

export default TodoItem;
