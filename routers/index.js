import { Router } from "express";
import adminRouter from "./admin.route.js";
import categoryRouter from "./category.route.js"
// import flashMsg from "../middlewares/flashMsg.js";

const router = Router();
router.use("/",adminRouter)
router.use("/category",categoryRouter);
export default router;
