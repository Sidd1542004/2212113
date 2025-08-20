import React, { useState } from "react";
import { log } from "../utils/logger";
import {
  Container,
  Typography,
  TextField,
  Button,
  Box,
  Grid,
  Paper,
} from "@mui/material";
import { shortenUrls } from "../api/urls";

const MAX_URLS = 5;
const DEFAULT_VALIDITY = 30;

const UrlShortenerPage = () => {
  const [inputs, setInputs] = useState(
    Array(MAX_URLS).fill({ originalUrl: "", validity: DEFAULT_VALIDITY, shortcode: "" })
  );
  const [errors, setErrors] = useState(Array(MAX_URLS).fill(null));
  const [results, setResults] = useState([]);
  const [submitError, setSubmitError] = useState("");

  const handleChange = (index, field, value) => {
    const newInputs = [...inputs];
    newInputs[index] = { ...newInputs[index], [field]: value };
    setInputs(newInputs);
  };

  const validateInput = () => {
    const newErrors = Array(MAX_URLS).fill(null);
    let valid = true;
    inputs.forEach((input, i) => {
      if (!input.originalUrl.trim()) return; // skip empty inputs

      try {
        new URL(input.originalUrl);
      } catch {
        newErrors[i] = "Invalid URL";
        valid = false;
        return;
      }

      if (input.validity <= 0) {
        newErrors[i] = "Validity must be positive";
        valid = false;
      }

      if (input.shortcode && !/^[a-zA-Z0-9]{4,10}$/.test(input.shortcode)) {
        newErrors[i] = "Shortcode must be 4-10 alphanumeric chars";
        valid = false;
      }
    });
    setErrors(newErrors);
    return valid;
  };

  const handleSubmit = async () => {
    if (!validateInput()) {
      await log("frontend", "warn", "urlShortenerPage", "Validation failed in URL input");
      return;
    }
    setSubmitError("");

    // filter out empty URLs
    const toShorten = inputs.filter(i => i.originalUrl.trim());

    if (toShorten.length === 0) {
      setSubmitError("Enter at least one URL");
      return;
    }

    try {
      await log("frontend", "info", "urlShortenerPage", `Shortening ${toShorten.length} URLs`);
      const apiResponse = await shortenUrls(toShorten);
      setResults(apiResponse);
      await log("frontend", "info", "urlShortenerPage", "URL shortening successful");
    } catch (error) {
      setSubmitError("Failed to shorten URLs: " + error.message);
      await log("frontend", "error", "urlShortenerPage", "URL shortening failed: " + error.message);
    }
  };

  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>URL Shortener</Typography>

      {inputs.map((input, idx) => (
        <Paper key={idx} sx={{ p: 2, mb: 2 }}>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={6}>
              <TextField
                label={`URL ${idx + 1}`}
                fullWidth
                value={input.originalUrl}
                onChange={(e) => handleChange(idx, "originalUrl", e.target.value)}
                error={!!errors[idx]}
                helperText={errors[idx]}
              />
            </Grid>
            <Grid item xs={6} md={3}>
              <TextField
                label="Validity (minutes)"
                type="number"
                fullWidth
                inputProps={{ min: 1 }}
                value={input.validity}
                onChange={(e) => handleChange(idx, "validity", e.target.value)}
              />
            </Grid>
            <Grid item xs={6} md={3}>
              <TextField
                label="Shortcode (optional)"
                fullWidth
                value={input.shortcode}
                onChange={(e) => handleChange(idx, "shortcode", e.target.value)}
              />
            </Grid>
          </Grid>
        </Paper>
      ))}

      {submitError && <Typography color="error" mb={2}>{submitError}</Typography>}

      <Box textAlign="center" mb={4}>
        <Button variant="contained" size="large" onClick={handleSubmit}>
          Shorten URLs
        </Button>
      </Box>

      {results.length > 0 && (
        <>
          <Typography variant="h5" gutterBottom>Shortened URLs</Typography>
          {results.map((res, idx) => (
            <Paper key={idx} sx={{ p: 2, mb: 2 }}>
              <Typography>
                Original: <a href={res.originalUrl} target="_blank" rel="noreferrer">{res.originalUrl}</a>
              </Typography>
              <Typography>
                Shortened URL: <a href={res.shortenedUrl} target="_blank" rel="noreferrer">{res.shortenedUrl}</a>
              </Typography>
              <Typography>
                Valid Until: {new Date(res.expiry).toLocaleString()}
              </Typography>
            </Paper>
          ))}
        </>
      )}
    </Container>
  );
};

export default UrlShortenerPage;
