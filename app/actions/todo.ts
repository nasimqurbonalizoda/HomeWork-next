"use server";

import { revalidatePath } from "next/cache";

const API = "https://689efd573fed484cf878a8e9.mockapi.io/users";

 export async function getTodos() {
  const res = await fetch(API, { cache: "no-store" });
  return res.json();
}

 export async function addTodo(formData: FormData) {
  const title = formData.get("title") as string;

  await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title,
      completed: false,
    }),
  });

  revalidatePath("/");
}

 export async function deleteTodo(formData: FormData) {
  const id = formData.get("id");

  await fetch(`${API}/${id}`, { method: "DELETE" });

  revalidatePath("/");
}

 export async function toggleTodo(formData: FormData) {
  const id = formData.get("id");
  const completed = formData.get("completed") === "true";

  await fetch(`${API}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ completed: !completed }),
  });

  revalidatePath("/");
}

 export async function editTodo(formData: FormData) {
  const id = formData.get("id");
  const title = formData.get("title");

  await fetch(`${API}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  });

  revalidatePath("/");
}
