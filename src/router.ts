import express from "express";
const router = express.Router();
import memberController from "./controllers/member.controller";

router.get("/", (req, res) => {
  res.send("Server ishlayapti");
}); // bu shunchaki tekshirish, darsda bunday bo'lmadi

export default router;
