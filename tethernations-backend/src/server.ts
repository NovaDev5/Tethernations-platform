import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import router from "./routes/routes";
import { rateLimit } from "express-rate-limit";

dotenv.config();

const app = express();

/*
 CORS Configuration
*/
const corsOptions: cors.CorsOptions = {
  origin: ["http://localhost:8080"],
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true,
};

const limiter = rateLimit({
  windowMs: 1000,
  max: 1,
  message: {
    error: "Too many requests, please try again later.",
  },
  standardHeaders: true,
  legacyHeaders: false,
});

app.use(cors(corsOptions));
app.use(express.json());
app.use(limiter)
app.use("/api", router);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
  });
};

startServer();
