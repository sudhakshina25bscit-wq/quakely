require("dotenv").config();

const express = require("express");
const path = require("path");

const app = express();
const port = Number(process.env.PORT) || 3000;
const host = "0.0.0.0";
const publicDir = path.join(__dirname, "public");
const configKeys = [
  "FIREBASE_API_KEY",
  "FIREBASE_AUTH_DOMAIN",
  "FIREBASE_PROJECT_ID",
  "FIREBASE_STORAGE_BUCKET",
  "FIREBASE_MESSAGING_SENDER_ID",
  "FIREBASE_APP_ID"
];

app.disable("x-powered-by");
app.use(express.json({ limit: "32kb" }));
app.use(express.static(publicDir, { extensions: ["html"] }));

app.get("/api/config", (_req, res) => {
  const firebase = Object.fromEntries(
    configKeys.map((key) => [key.replace("FIREBASE_", "").toLowerCase().replace(/_([a-z])/g, (_, letter) => letter.toUpperCase()), process.env[key] || ""])
  );
  res.json({
    firebase,
    adminEmails: (process.env.ADMIN_EMAILS || "").split(",").map((email) => email.trim().toLowerCase()).filter(Boolean)
  });
});

app.get("/api/earthquakes", async (req, res) => {
  const range = ["hour", "day", "week", "month"].includes(req.query.range) ? req.query.range : "day";
  const endpoint = `https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_${range}.geojson`;
  try {
    const response = await fetch(endpoint, { headers: { Accept: "application/geo+json" }, signal: AbortSignal.timeout(10000) });
    if (!response.ok) throw new Error(`USGS returned HTTP ${response.status}`);
    res.set("Cache-Control", "public, max-age=60, stale-while-revalidate=120");
    res.json(await response.json());
  } catch (error) {
    console.error("USGS feed request failed:", error.message);
    res.status(502).json({ error: "Live earthquake data is temporarily unavailable. Please try again shortly." });
  }
});

app.get("*", (_req, res) => res.sendFile(path.join(publicDir, "index.html")));

app.listen(port, host, () => {
  console.log(`QUAKELY is listening on ${host}:${port}`);
});
