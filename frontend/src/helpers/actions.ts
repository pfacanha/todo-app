export async function createTodo(task: string) {
  const response = await fetch("http://localhost:3000/create", {
    method: "POST",
    body: JSON.stringify({ task }),
    headers: { "Content-Type": "application/json" },
  });

  const result = await response.json();

  return result;
}
export async function fetchTodos() {
  const response = await fetch("http://localhost:3000/", {
    headers: { "Content-Type": "application/json" },
    method: "GET",
  });

  const result = await response.json();

  return result;
}
export async function getTodo(id: string) {
  const response = await fetch(`http://localhost:3000/${id}/todo`, {
    headers: { "Content-Type": "application/json" },
    method: "GET",
  });

  const result = await response.json();

  return result;
}
export async function deleteTodo(id: string) {
  const response = await fetch(`http://localhost:3000/${id}/delete`, {
    method: "DELETE",
  });

  if (!response) {
    throw new Error("Failed to delete todo");
  }

  return true;
}
export async function updateTodo(id: string, task: string) {
  const response = await fetch(`http://localhost:3000/${id}/update`, {
    method: "PUT",
    body: JSON.stringify({ task }),
    headers: { "Content-Type": "application/json" },
  });

  if (!response) {
    throw new Error("Failed to delete todo");
  }

  return true;
}
