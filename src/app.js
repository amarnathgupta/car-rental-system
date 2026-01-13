import express from "express";
import router from "./routes/index.js";

export const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello World");
});
app.use("/api/v1", router);
