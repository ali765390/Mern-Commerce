import express from "express";
import {test} from "../controllers/testcontroller.js";
const router=express.Router();
router.get("/test",test);
export default router;
