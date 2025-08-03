type Props = {
  id: string;
  task: string;
  completed: boolean;
  onDelete: (id: string) => void;
  onEdit: (id: string) => void;
};

export default function Todo({ id, task, completed, onDelete, onEdit }: Props) {
  return (
    <>
      <span>
        {id} - {task}
      </span>
      <button
        type="button"
        style={{ margin: "5px", padding: "5px" }}
        onClick={() => onDelete(id)}
      >
        Delete
      </button>
      <button
        type="button"
        style={{ margin: "5px", padding: "5px" }}
        onClick={() => onEdit(id)}
      >
        Edit
      </button>
      <span>{completed}</span>
    </>
  );
}
