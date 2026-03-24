import express from "express";
import { upload } from "../middleware/multer.js";
import { analyzeResume, createInterview, finishInterview, getInterviews, getSpecificInterview, submitAnswer } from "../controller/interview.controller.js";
import { isAuth } from "../middleware/isAuth.js";

const router = express.Router();

router.post("/analyze",isAuth , upload.single("resume"), analyzeResume);
router.post("/generate-questions",isAuth,createInterview)
router.post("/submit-answer",isAuth,submitAnswer)
router.post("/finish-interview",isAuth,finishInterview)

router.get("/get-interview",isAuth,getInterviews)
router.get("/getSpecific-interview/:id",isAuth,getSpecificInterview)

export default router;
