import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import fileUpload from 'express-fileupload';
import planRoutes from "./routes/planRoutes.js";
import testimonialRoutes from "./routes/testimonialRoutes.js";
import galleryRoutes from './routes/galleryRoutes.js';
import attachCarEarningPlanRoutes from './routes/attachCarEarningPlanRoutes.js';
import supportRoutes from './routes/supportRoutes.js';
import jobRoutes from './routes/jobRoutes.js';
import enquiryRoutes from './routes/enquiryRoutes.js';

dotenv.config();
connectDB();

const app = express();
app.use(express.json());
app.use(cors());

// Example route
app.get("/", (req, res) => {
  res.send("API is running successfully 🚀");
});

app.use(fileUpload({
  limits: { fileSize: 5 * 1024 * 1024 },
  abortOnLimit: true
}));

// Import routes - FIXED: Changed from /api/job to /api/jobs
app.use("/api/plans", planRoutes);
app.use("/api/testimonials", testimonialRoutes);
app.use('/api/gallery', galleryRoutes);
app.use('/api/earning-plans', attachCarEarningPlanRoutes);
app.use('/api/support-requests', supportRoutes);
app.use('/api/jobs', jobRoutes);
app.use('/api/enquiries', enquiryRoutes);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));