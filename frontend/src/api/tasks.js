const BASE = "/tasks";

async function request(url, options = {}) {
  let res;
  try {
    res = await fetch(url, {
      headers: { "Content-Type": "application/json" },
      ...options,
    });
  } catch (err) {
    throw new Error("Cannot reach the server. Is the backend running on port 3001?");
  }

  const text = await res.text();
  if (!text) throw new Error(`Server returned an empty response (${res.status})`);

  let body;
  try {
    body = JSON.parse(text);
  } catch {
    throw new Error(`Unexpected response from server: ${text.slice(0, 100)}`);
  }

  if (!res.ok) throw new Error(body.error || `Request failed with status ${res.status}`);
  return body.data;
}

export const api = {
  getTasks: (filter) =>
    request(`${BASE}${filter ? `?filter=${filter}` : ""}`),

  createTask: (title) =>
    request(BASE, { method: "POST", body: JSON.stringify({ title }) }),

  updateTask: (id, patch) =>
    request(`${BASE}/${id}`, { method: "PATCH", body: JSON.stringify(patch) }),

  deleteTask: (id) =>
    request(`${BASE}/${id}`, { method: "DELETE" }),
};
