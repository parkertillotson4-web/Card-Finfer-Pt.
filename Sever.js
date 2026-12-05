const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Card finder.PT backend is running!");
});

app.get("/search", (req, res) => {
  res.json({
    message: "Card finder.PT search is ready",
    query: req.query.q || ""
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Card finder.PT is running on port " + PORT);
});
