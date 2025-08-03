import { useState } from "react";

type Props = {
  onCreateTodo: (task: string) => void;
};

export default function Header({ onCreateTodo }: Props) {
  const [task, setTask] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    onCreateTodo(task);

    setTask("");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const task = e.target.value;

    setTask(task);
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <label htmlFor="task" style={{ margin: "10px" }}>
          Todo Task
        </label>
        <input name="task" type="text" value={task} onChange={handleChange} />
        <button type="submit">Create</button>
      </form>
    </>
  );
}
