import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { log } from "../utils/logger";

const RedirectHandler = () => {
  const { shortcode } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    // Simulate fetch original URL by shortcode
    async function fetchOriginalUrl() {
      try {
        await log("frontend", "info", "redirectHandler", `Redirecting shortcode: ${shortcode}`);

        // Replace below with actual API call to fetch original URL by shortcode
        // For now, just simulate redirect to example.com
        const originalUrl = "https://example.com";

        window.location.href = originalUrl;
      } catch (err) {
        await log("frontend", "error", "redirectHandler", `Failed to redirect shortcode: ${shortcode}, error: ${err.message}`);
        // Redirect to home on failure
        navigate("/", { replace: true });
      }
    }

    fetchOriginalUrl();
  }, [shortcode, navigate]);

  return <div>Redirecting...</div>;
};

export default RedirectHandler;
