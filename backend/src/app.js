import express from "express";
import openingRoutes from "./routes/opening.route.js";
import variationRoutes from "./routes/variation.route.js";
import cors from "cors";

const app = express();

app.use(express.json());

const corsOptions = {
  origin: ["http://localhost:5173"],
  credentials: true,
};
app.use(cors(corsOptions));
//routes
app.use("/api/v1/openings", openingRoutes);
app.use("/api/v1/variations", variationRoutes);

//error handling middleware
app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    status: "error",
    message: err.message || "Internal Server Error",
  });
});

export default app;
