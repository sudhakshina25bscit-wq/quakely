const fs = require("node:fs");
const path = require("node:path");
const dotenv = require("dotenv");

const projectDir = path.resolve(__dirname, "..");
dotenv.config({ path: path.join(projectDir, ".env") });

const firebase = {
  apiKey: process.env.FIREBASE_API_KEY || "",
  authDomain: process.env.FIREBASE_AUTH_DOMAIN || "",
  projectId: process.env.FIREBASE_PROJECT_ID || "",
  storageBucket: process.env.FIREBASE_STORAGE_BUCKET || "",
  messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID || "",
  appId: process.env.FIREBASE_APP_ID || ""
};
const adminEmails = (process.env.ADMIN_EMAILS || "")
  .split(",")
  .map((email) => email.trim().toLowerCase())
  .filter(Boolean);

fs.writeFileSync(
  path.join(projectDir, "public", "native-config.json"),
  `${JSON.stringify({ firebase, adminEmails }, null, 2)}\n`
);
