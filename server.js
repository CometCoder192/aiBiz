// server.js
const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// Replace with your actual flow URL + API key
const FLOW_URL = "https://api.worqhat.com/flows/trigger/f13c9e54-2827-48d6-874e-3d0146d5b33c";
const API_KEY = "wh_meh762pv9VIGUZzhj5cXZLQZ2Va2ftGZZhM4w853m30";

app.post("/generate-report", async (req, res) => {
  try {
    const { businessIdea } = req.body;

    const payload = {
      "business idea": businessIdea || "Default test idea"
    };

    // ✅ Request WorqHat as raw text
    const response = await axios.post(FLOW_URL, payload, {
      headers: {
        Authorization: `Bearer ${API_KEY}`,
        "Content-Type": "application/json"
      },
      responseType: "text"
    });

    let data;

    try {
      // ✅ Try parsing JSON
      data = JSON.parse(response.data);
    } catch (err) {
      // ❌ If not valid JSON, return a safe message
      console.warn("⚠️ WorqHat did not return valid JSON. Raw data below:");
      console.warn(response.data);

      return res.json({
        error: true,
        message: "No data found in API response",
        raw: response.data
      });
    }

    // ✅ If JSON parsed successfully but empty
    if (!data || Object.keys(data).length === 0) {
      return res.json({
        error: true,
        message: "No data found in API response"
      });
    }

    console.log("=== WorqHat Response (parsed) ===");
    console.dir(data, { depth: null });

    res.json(data);

  } catch (error) {
    console.error("=== Error from WorqHat ===");
    if (error.response) {
      res.status(error.response.status).json({
        error: true,
        status: error.response.status,
        data: error.response.data
      });
    } else {
      res.status(500).json({ error: true, message: error.message });
    }
  }
});

app.listen(3000, () => {
  console.log("✅ Server running on http://localhost:3000");
});
