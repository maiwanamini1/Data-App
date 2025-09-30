import { Router } from "express";
import { version } from "mongoose";

const router = Router();

router.get("/info", (req, res) => {
  res.json({ 
    message: "API is running",
   });
});

export default router;  