import express from "express";
import variationController from "../controllers/variation.controller.js";

const router = express.Router();

router.route("/").post(variationController.addVariation);

export default router;
