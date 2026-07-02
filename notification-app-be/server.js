import express from "express";
import cors from "cors";
import axios from "axios";

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

const REMOTE_URL = "http://4.224.186.213/evaluation-service/notifications";

const client = axios.create({
  baseURL: REMOTE_URL,
  timeout: 10000,
});

process.on("uncaughtException", (err) => {
  console.error("Uncaught error:", err.message);
});

process.on("unhandledRejection", (reason, promise) => {
  console.error("Unhandled rejection:", reason);
});

const getAuthHeader = (req) => {
  const headers = {};
  const auth = req.headers.authorization || req.headers["x-auth-token"];
  const queryToken = req.query?.authToken;
  const bodyToken = req.body?.authToken;

  if (auth) {
    headers.authorization = auth.startsWith("Bearer ") ? auth : `Bearer ${auth}`;
  } else if (queryToken) {
    headers.authorization = `Bearer ${queryToken}`;
  } else if (bodyToken) {
    headers.authorization = `Bearer ${bodyToken}`;
  }

  return Object.keys(headers).length ? headers : undefined;
};

app.get("/evaluation-service/notifications", async (req, res) => {
  try {
    const response = await client.get("", { 
      params: req.query,
      headers: getAuthHeader(req)
    });
    res.json(response.data);
  } catch (err) {
    res.status(err.response?.status || 500).json({
      success: false,
      error: {
        code: err.response?.data?.error?.code || "SERVER_ERROR",
        message: err.response?.data?.error?.message || err.message,
      },
    });
  }
});

app.get("/evaluation-service/notifications/:id", async (req, res) => {
  try {
    const response = await client.get(`/${req.params.id}`, {
      headers: getAuthHeader(req)
    });
    res.json(response.data);
  } catch (err) {
    res.status(err.response?.status || 500).json({
      success: false,
      error: {
        code: err.response?.data?.error?.code || "NOT_FOUND",
        message: err.response?.data?.error?.message || "Not found",
      },
    });
  }
});

app.patch("/evaluation-service/notifications/:id/read", async (req, res) => {
  try {
    const response = await client.patch(`/${req.params.id}/read`, req.body, {
      headers: getAuthHeader(req)
    });
    res.json(response.data);
  } catch (err) {
    res.status(err.response?.status || 500).json({
      success: false,
      error: {
        code: err.response?.data?.error?.code || "SERVER_ERROR",
        message: err.response?.data?.error?.message || err.message,
      },
    });
  }
});

app.patch("/evaluation-service/notifications/read-bulk", async (req, res) => {
  try {
    const response = await client.patch("/read-bulk", req.body, {
      headers: getAuthHeader(req)
    });
    res.json(response.data);
  } catch (err) {
    res.status(err.response?.status || 500).json({
      success: false,
      error: {
        code: err.response?.data?.error?.code || "SERVER_ERROR",
        message: err.response?.data?.error?.message || err.message,
      },
    });
  }
});

app.delete("/evaluation-service/notifications/:id", async (req, res) => {
  try {
    const response = await client.delete(`/${req.params.id}`, {
      headers: getAuthHeader(req)
    });
    res.status(response.status).send(response.data);
  } catch (err) {
    res.status(err.response?.status || 500).json({
      success: false,
      error: {
        code: err.response?.data?.error?.code || "NOT_FOUND",
        message: err.response?.data?.error?.message || "Not found",
      },
    });
  }
});

app.delete("/evaluation-service/notifications", async (req, res) => {
  try {
    const response = await client.delete("", { 
      data: req.body,
      headers: getAuthHeader(req)
    });
    res.json(response.data);
  } catch (err) {
    res.status(err.response?.status || 500).json({
      success: false,
      error: {
        code: err.response?.data?.error?.code || "SERVER_ERROR",
        message: err.response?.data?.error?.message || err.message,
      },
    });
  }
});

app.get("/evaluation-service/notifications/stats", async (req, res) => {
  try {
    const response = await client.get("/stats", {
      headers: getAuthHeader(req)
    });
    res.json(response.data);
  } catch (err) {
    res.status(err.response?.status || 500).json({
      success: false,
      error: {
        code: err.response?.data?.error?.code || "SERVER_ERROR",
        message: err.response?.data?.error?.message || err.message,
      },
    });
  }
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
  console.log(`Proxy API: http://localhost:${PORT}/evaluation-service/notifications`);
  console.log(`Remote: ${REMOTE_URL}`);
});
