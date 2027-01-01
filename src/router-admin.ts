import express from "express";
import memberController from "./controllers/member.controller";
import restaurantController from "./controllers/restaurant.controller";

const router = express.Router();

router.get("/", restaurantController.goHome);
router.get("/login", restaurantController.getLogin);
router.get("/signup", restaurantController.getSignup);

router.post("/login", memberController.login);
router.post("/signup", memberController.signup);

export default router;
