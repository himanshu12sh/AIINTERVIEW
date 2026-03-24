import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { connectDb } from "./config/db.js";
import cookieParser from "cookie-parser";
import route from "./routes/auth.route.js";
import router from "./routes/user.route.js";
import resumeRoutes from "./routes/interview.route.js";
dotenv.config();
const port = process.env.PORT || 4001;
const app = express();
connectDb();
app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: "https://ai-interview-by.netlify.app/",
    credentials: true,
  }),
);

app.use("/api/auth", route);
app.use("/api/user", router);
app.use("/api/resume", resumeRoutes);

app.listen(port, () => {
  console.log(`Server is running on port: ${port}`);
});
