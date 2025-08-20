import React, { useEffect, useState } from "react";
import { Container, Typography, Paper, Table, TableBody, TableCell, TableHead, TableRow } from "@mui/material";
import { fetchStatistics } from "../api/urls";
import { log } from "../utils/logger";

const StatisticsPage = () => {
  const [stats, setStats] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        await log("frontend", "info", "statisticsPage", "Fetching stats");
        const data = await fetchStatistics();
        setStats(data);
      } catch (err) {
        setError("Failed to load statistics");
        await log("frontend", "error", "statisticsPage", "Failed to fetch stats: " + err.message);
      }
    })();
  }, []);

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>URL Statistics</Typography>

      {error && <Typography color="error" mb={2}>{error}</Typography>}

      <Paper>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Short URL</TableCell>
              <TableCell>Original URL</TableCell>
              <TableCell>Created At</TableCell>
              <TableCell>Expires At</TableCell>
              <TableCell>Click Count</TableCell>
              <TableCell>Details</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {stats.map((stat) => (
              <TableRow key={stat.shortcode}>
                <TableCell>{stat.shortUrl}</TableCell>
                <TableCell>{stat.originalUrl}</TableCell>
                <TableCell>{new Date(stat.createdAt).toLocaleString()}</TableCell>
                <TableCell>{new Date(stat.expiresAt).toLocaleString()}</TableCell>
                <TableCell>{stat.clickCount}</TableCell>
                <TableCell>
                  {stat.clickDetails && stat.clickDetails.map((click, idx) => (
                    <div key={idx}>
                      {new Date(click.timestamp).toLocaleString()} - {click.geo} - {click.source}
                    </div>
                  ))}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Container>
  );
};

export default StatisticsPage;
