import helmet from "helmet";
import cors from "cors";
import rateLimit from "express-rate-limit";
import mongoSanitize from "express-mongo-sanitize";

// Secure HTTP headers using Helmet
export const helmetMiddleware = helmet();

// Enable CORS for frontend requests (Angular app)
export const corsMiddleware = cors({
  origin: 'http://localhost:4200',
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
});

// Limit repeated requests to prevent abuse (rate limiting)
export const rateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100,
  message: {
    success: false,
    message: "Too many requests, please try again after 15 minutes",
  },
});

// Sanitize input to prevent NoSQL injection attacks
export const sanitize = (req, res, next) => {
  mongoSanitize.sanitize(req.body);
  mongoSanitize.sanitize(req.params);
  mongoSanitize.sanitize(req.query);
  next();
};