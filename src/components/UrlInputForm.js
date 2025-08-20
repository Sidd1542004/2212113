import React from "react";
import { Grid, TextField, Paper, Typography } from "@mui/material";

const UrlInputForm = ({ index, data, error, onChange }) => {
  return (
    <Paper sx={{ p: 2, mb: 2 }}>
      <Typography variant="subtitle1">URL {index + 1}</Typography>
      <Grid container spacing={2} alignItems="center">
        <Grid item xs={12} md={6}>
          <TextField
            label="Original URL"
            value={data.originalUrl}
            fullWidth
            onChange={(e) => onChange(index, "originalUrl", e.target.value)}
            error={!!error}
            helperText={error}
          />
        </Grid>
        <Grid item xs={6} md={3}>
          <TextField
            type="number"
            label="Validity (minutes)"
            value={data.validity}
            onChange={(e) => onChange(index, "validity", e.target.value)}
            inputProps={{ min: 1 }}
            fullWidth
          />
        </Grid>
        <Grid item xs={6} md={3}>
          <TextField
            label="Shortcode (optional)"
            value={data.shortcode}
            onChange={(e) => onChange(index, "shortcode", e.target.value)}
            fullWidth
          />
        </Grid>
      </Grid>
    </Paper>
  );
};

export default UrlInputForm;
