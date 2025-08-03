import { useNavigate } from "react-router-dom";
import Todo from "./Todo";
import { deleteTodo, fetchTodos } from "../helpers/actions";
import type { TTodo } from "../types";

type Props = {
  todos: TTodo[];
  setTodos: React.Dispatch<React.SetStateAction<TTodo[]>>;
};

export default function Todos({ todos, setTodos }: Props) {
  const navigate = useNavigate();

  const handleDeleteTodo = async (id: string) => {
    await deleteTodo(id);

    const filteredTodos = await fetchTodos();
    setTodos(filteredTodos);
  };

  const handleEditTodo = async (id: string) => {
    navigate(`/${id}/edit`, { state: { todos } });
  };

  return (
    <div>
      {todos.map((todo, index) => (
        <Todo
          key={index}
          id={todo.id}
          task={todo.task}
          completed={todo.isCompleted}
          onDelete={handleDeleteTodo}
          onEdit={handleEditTodo}
        />
      ))}
    </div>
  );
}
