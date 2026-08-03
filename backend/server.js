require("dotenv").config();

const express = require("express");
const cors = require("cors");

const githubRoutes = require("./routes/github");

const app = express();

app.use(cors({
     origin:[
   "http://localhost:5173",
   "https://repolens-rho.vercel.app"
 ],
 credentials:true
}));
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Backend Working");
});
app.use("/api/github", githubRoutes);

const PORT = process.env.PORT || 5000;

if (process.env.NODE_ENV !== "production") {
  app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
  });
}

module.exports = app;