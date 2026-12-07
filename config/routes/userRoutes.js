import { Router } from "express";
import { signup } from "../controller/login";

const router = Router();

router.post("/signup", signup);

export default router;