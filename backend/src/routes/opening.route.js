import express from "express";
import openingController from "../controllers/opening.controller.js";

const router = express.Router();

router.route("/").get(openingController.getOpenings);
router.route("/").post(openingController.addNewOpening);

export default router;
