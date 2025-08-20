// src/api/urls.js

const BASE_API_URL = "http://20.244.56.144/evaluation-service";

function getToken() {
  return localStorage.getItem("access_token") || "";
}

/**
 * Shortens URLs by sending to backend:
 * Accepts array of { originalUrl, validity, shortcode }
 */
export async function shortenUrls(urls) {
  const url = `${BASE_API_URL}/shorten`;
  const token = getToken();

  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ urls }), // Adjust body if your API expects something different
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Failed to shorten URLs: ${err}`);
  }

  return res.json();
}

/**
 * Fetches statistics of shortened URLs.
 */
export async function fetchStatistics() {
  const url = `${BASE_API_URL}/stats`;
  const token = getToken();

  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    throw new Error("Failed to fetch statistics");
  }

  return res.json();
}
