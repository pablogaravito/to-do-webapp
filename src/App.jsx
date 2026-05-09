import { useState, useEffect } from "react";
import Header from "./components/Header";
import AddTodoForm from "./components/AddTodoForm";
import TodoList from "./components/TodoList";

function App() {
  const [name, setName] = useState(() => localStorage.getItem("name") || "");
  const [todos, setTodos] = useState(
    () => JSON.parse(localStorage.getItem("todos")) || [],
  );

  useEffect(() => {
    localStorage.setItem("name", name);
  }, [name]);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  function handleAddTodo(todo) {
    setTodos([...todos, todo].sort((a, b) => a.done - b.done));
  }

  function handleDelete(id) {
    setTodos(todos.filter((todo) => todo.createdAt !== id));
  }

  function handleToggle(id) {
    setTodos(
      todos
        .map((todo) =>
          todo.createdAt === id ? { ...todo, done: !todo.done } : todo,
        )
        .sort((a, b) => a.done - b.done),
    );
  }

  function handleEdit(id, newContent) {
    setTodos(
      todos.map((todo) =>
        todo.createdAt === id ? { ...todo, content: newContent } : todo,
      ),
    );
  }

  return (
    <div className="min-h-screen bg-zinc-900 dark:bg-zinc-900 light:bg-zinc-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-zinc-800 dark:bg-zinc-800 light:bg-white rounded-2xl p-6 shadow-xl">
        <Header name={name} onNameChange={setName} />
        <AddTodoForm onAdd={handleAddTodo} />
        <TodoList
          todos={todos}
          onDelete={handleDelete}
          onToggle={handleToggle}
          onEdit={handleEdit}
        />
      </div>
    </div>
  );
}

export default App;
