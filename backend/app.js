import express from "express";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.routes.js";
import courseRoutes from "./routes/course.routes.js";
import lessonRoutes from "./routes/lesson.routes.js";
import enrollmentRoutes from "./routes/enrollment.routes.js";
import commentRoutes from "./routes/comment.routes.js";
import userRoutes from "./routes/user.routes.js";
import {
  helmetMiddleware,
  corsMiddleware,
  rateLimiter,
  sanitize,
} from "./middlewares/security.js";

dotenv.config();

const app = express();

app.use(helmetMiddleware);
app.use(corsMiddleware);
app.use(rateLimiter);
app.use(sanitize);
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/courses/:courseId/lessons", lessonRoutes);
app.use("/api/courses/:courseId/enroll", enrollmentRoutes);
app.use("/api/enrollments", enrollmentRoutes);
app.use("/api/lessons/:lessonId/comments", commentRoutes);
app.use("/api/comments", commentRoutes);
app.use("/api/users", userRoutes);

// Global Error Handler
app.use((err, req, res, next) => {
  const status = err.statusCode || 500;
  const message = err.message || "Internal Server Error";
  res.status(status).json({ success: false, message });
});

export default app;