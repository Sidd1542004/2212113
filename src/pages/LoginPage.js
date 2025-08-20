import React, { useState } from "react";
import { Container, TextField, Button, Typography, Box } from "@mui/material";
import { authenticateUser } from "../api/auth";
import { log } from "../utils/logger";

const LoginPage = ({ onLogin }) => {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [rollNo, setRollNo] = useState("");
  const [accessCode, setAccessCode] = useState("");
  const [clientID, setClientID] = useState("");
  const [clientSecret, setClientSecret] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await log("frontend", "info", "loginPage", "User attempting login");

      const token = await authenticateUser({
        email,
        name,
        rollNo,
        accessCode,
        clientID,
        clientSecret,
      });

      onLogin(token);
      await log("frontend", "info", "loginPage", "Login successful");
    } catch (err) {
      setError(err.message || "Login failed");
      await log("frontend", "error", "loginPage", "Login failed: " + err.message);
    }
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 5 }}>
      <Typography variant="h5" gutterBottom>Login</Typography>
      <Box component="form" onSubmit={handleSubmit} noValidate>
        <TextField
          label="Email"
          value={email}
          fullWidth
          onChange={(e) => setEmail(e.target.value)}
          margin="normal"
          required
        />
        <TextField
          label="Name"
          value={name}
          fullWidth
          onChange={(e) => setName(e.target.value)}
          margin="normal"
          required
        />
        <TextField
          label="Roll Number"
          value={rollNo}
          fullWidth
          onChange={(e) => setRollNo(e.target.value)}
          margin="normal"
          required
        />
        <TextField
          label="Access Code"
          value={accessCode}
          fullWidth
          onChange={(e) => setAccessCode(e.target.value)}
          margin="normal"
          required
        />
        <TextField
          label="Client ID"
          value={clientID}
          fullWidth
          onChange={(e) => setClientID(e.target.value)}
          margin="normal"
          required
        />
        <TextField
          label="Client Secret"
          value={clientSecret}
          fullWidth
          onChange={(e) => setClientSecret(e.target.value)}
          margin="normal"
          required
          type="password"
        />
        {error && <Typography color="error" mt={2}>{error}</Typography>}
        <Button variant="contained" type="submit" sx={{ mt: 3 }}>
          Login
        </Button>
      </Box>
    </Container>
  );
};

export default LoginPage;
