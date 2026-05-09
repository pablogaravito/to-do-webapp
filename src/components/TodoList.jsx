import TodoItem from "./TodoItem";

function TodoList({ todos, onDelete, onToggle, onEdit }) {
  if (todos.length === 0) {
    return (
      <p className="text-center text-zinc-500 text-sm py-8">
        No tasks yet. Add one above!
      </p>
    );
  }

  return (
    <div className="max-h-80 overflow-y-auto pr-1">
      {todos.map((todo) => (
        <TodoItem
          key={todo.createdAt}
          todo={todo}
          onDelete={onDelete}
          onToggle={onToggle}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
}

export default TodoList;
