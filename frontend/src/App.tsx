import { useEffect, useState } from "react";
import type { TTodo } from "./types";
import Header from "./components/Header";
import Todos from "./components/Todos";
import { createTodo, fetchTodos } from "./helpers/actions";

function App() {
  const [todos, setTodos] = useState<TTodo[]>([]);

  useEffect(() => {
    async function getTodos() {
      const todos = await fetchTodos();

      setTodos(todos);
    }
    getTodos();
  }, []);

  const handleCreateTodo = async (task: string) => {
    await createTodo(task);
    const todos = await fetchTodos();
    setTodos(todos);
  };

  return (
    <div className="text-center">
      <h1>Todo App</h1>
      <Header onCreateTodo={handleCreateTodo} />
      <Todos todos={todos} setTodos={setTodos} />
    </div>
  );
}

export default App;
