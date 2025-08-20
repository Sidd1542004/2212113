// src/api/auth.js

const AUTH_API_URL = "http://20.244.56.144/evaluation-service/auth";

/**
 * Authenticates user with given credentials and saves token to localStorage
 * Replace credentials with your own registered info.
 */
export async function authenticateUser(credentials) {
  const res = await fetch(AUTH_API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials),
  });

  if (!res.ok) {
    throw new Error(`Authentication failed: ${res.statusText}`);
  }

  const data = await res.json();
  localStorage.setItem("access_token", data.access_token);
  return data.access_token;
}
export function getAccessToken() {
  return localStorage.getItem("access_token");
}
