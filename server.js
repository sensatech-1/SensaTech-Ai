// server.js
import express from "express";
import cors from "cors";
import fetch from "node-fetch"; // or native fetch if Node 18+

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;

// API key from GitHub Secrets (set in GitHub or locally as environment variable)
const API_KEY = process.env.OPENROUTER_API_KEY;

app.post("/ask", async (req, res) => {
  const { prompt, memory } = req.body;

  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "openai/gpt-3.5-turbo",
        messages: memory.concat({ role: "user", content: prompt })
      })
    });

    const data = await response.json();
    res.json({ reply: data.choices[0].message.content });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));