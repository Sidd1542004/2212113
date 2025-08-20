import React from "react";
import { Paper, Typography } from "@mui/material";

const ShortenedUrlCard = ({ urlInfo }) => {
  return (
    <Paper sx={{ p: 2, mb: 2 }}>
      <Typography>
        Original: <a href={urlInfo.originalUrl} target="_blank" rel="noreferrer">{urlInfo.originalUrl}</a>
      </Typography>
      <Typography>
        Shortened URL: <a href={urlInfo.shortenedUrl} target="_blank" rel="noreferrer">{urlInfo.shortenedUrl}</a>
      </Typography>
      <Typography>
        Valid Until: {new Date(urlInfo.expiry).toLocaleString()}
      </Typography>
    </Paper>
  );
};

export default ShortenedUrlCard;
