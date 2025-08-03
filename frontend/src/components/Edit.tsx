import { useNavigate, useParams } from "react-router-dom";
import { getTodo, updateTodo } from "../helpers/actions";
import { useEffect, useState } from "react";
import type { TTodo } from "../types";

export default function Edit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [todo, setTodo] = useState<TTodo>();

  useEffect(() => {
    async function fetchTodo() {
      if (id) {
        const result = await getTodo(id);
        setTodo(result);
      }
    }

    fetchTodo();
  }, []);

  if (!todo) return <p>Loading...</p>;

  const toggleCompletion = () => {
    //if clicked, changes from current state to the other
    if (!todo) return;

    // Create a new updated object and set it
    setTodo({
      ...todo,
      isCompleted: !todo.isCompleted,
    });
  };

  const handleChange = async (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newTask = e.target.value;

    setTodo({ ...todo, task: newTask });
  };

  const handleEdit = async () => {
    if (!id || !todo) return;

    await updateTodo(id, todo.task);
    alert("Todo updated sucessfully!");

    navigate("/");
  };

  return (
    <ul key={todo.id}>
      <li>ID: {todo.id}</li>

      <li>
        Task:{" "}
        <textarea
          onChange={handleChange}
          value={todo.task}
          rows={2}
          cols={20}
        />
        <button onClick={handleEdit}>Finish Edit</button>
      </li>

      <li onClick={toggleCompletion} style={{ cursor: "pointer" }}>
        Completed: {todo.isCompleted ? "Yes" : "No"}
      </li>
    </ul>
  );
}
