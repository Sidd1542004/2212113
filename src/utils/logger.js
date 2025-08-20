// src/utils/logger.js

const LOG_API_URL = "http://20.244.56.144/evaluation-service/logs";

// Hardcoded token (replace this string only if your token changes)
const ACCESS_TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiIyMjEyMTEzQG5lYy5lZHUuaW4iLCJleHAiOjE3NTU2NzA4MzgsImlhdCI6MTc1NTY2OTkzOCwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbGllcyB... [token truncated here for readability] ...ilvo";

/**
 * Reusable logging function for frontend.
 * Sends logs to backend API and prints to console.
 *
 * @param {string} stack - "frontend" or "backend"
 * @param {string} level - "debug", "info", "warn", "error", "fatal"
 * @param {string} packageName - Package name such as "api", "component", "page"
 * @param {string} message - Descriptive log message
 */
export async function log(stack, level, packageName, message) {
  console[level](`[${stack}] [${packageName}] ${message}`);

  try {
    const res = await fetch(LOG_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${ACCESS_TOKEN}`,
      },
      body: JSON.stringify({ stack, level, package: packageName, message }),
    });

    if (!res.ok) {
      console.warn("Failed to send log:", await res.text());
    }
  } catch (error) {
    console.warn("Logging error:", error);
  }
}

