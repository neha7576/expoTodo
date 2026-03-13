const API_URL = process.env.EXPO_PUBLIC_API_URL;

export const getTodos = async () => {
  const res = await fetch(`${API_URL}/api/todos`);

  if (!res.ok) {
    throw new Error("Failed to fetch todos");
  }

  const data = await res.json();
  return data;
};

export const addTodo = async (title:string, description:string) => {
  const res = await fetch(`${API_URL}/api/todos`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      title,
      description,
    }),
  });

  return res.json();
};