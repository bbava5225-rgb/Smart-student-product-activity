const API_BASE = import.meta.env.VITE_API_URL || "";

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Request failed with status ${res.status}`);
  }

  return res.json();
}

export function normalizeItemToTask(item) {
  return {
    id: item.id,
    title: item.title,
    subject: item.subject || "General",
    date: item.date || (item.created_at ? String(item.created_at).slice(0, 10) : ""),
    time: item.time || "",
    priority: item.priority || "Medium",
    completed: Boolean(item.completed),
  };
}

export async function checkHealth() {
  return request("/api/health");
}

export async function fetchItems() {
  const items = await request("/api/items");
  return items.map(normalizeItemToTask);
}

export async function createItem(task) {
  const created = await request("/api/items", {
    method: "POST",
    body: JSON.stringify({
      title: task.title,
      subject: task.subject,
      date: task.date,
      time: task.time,
      priority: task.priority,
      completed: task.completed ? 1 : 0,
    }),
  });
  return normalizeItemToTask(created);
}

export async function updateItem(id, patch) {
  const updated = await request(`/api/items/${id}`, {
    method: "PATCH",
    body: JSON.stringify(patch),
  });
  return normalizeItemToTask(updated);
}

export async function deleteItem(id) {
  return request(`/api/items/${id}`, {
    method: "DELETE",
  });
}
