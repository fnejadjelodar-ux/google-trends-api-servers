import express from "express";
import googleTrends from "google-trends-api";

const app = express();
const port = process.env.PORT || 3000;

// Endpoint: daily trends for IR
app.get("/trends", async (req, res) => {
  try {
    const data = await googleTrends.dailyTrends({
      geo: "IR"
    });

    res.json(JSON.parse(data));
  } catch (err) {
    res.status(500).json({ error: err.toString() });
  }
});

// Endpoint: related keywords
app.get("/related", async (req, res) => {
  try {
    const keyword = req.query.keyword;

    if (!keyword) {
      return res.status(400).json({ error: "keyword is required" });
    }

    const data = await googleTrends.relatedQueries({
      keyword,
      geo: "IR"
    });

    res.json(JSON.parse(data));
  } catch (err) {
    res.status(500).json({ error: err.toString() });
  }
});

app.listen(port, () => {
  console.log("Google Trends API running on port", port);
});
