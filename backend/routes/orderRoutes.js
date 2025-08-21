import express from "express";
import { createOrder,getMyOrders,getAllOrders} from "../controllers/orderController.js";
import { authMiddleware } from "../middleware/auth.js";

const router = express.Router();

router.get("/", getAllOrders);
router.get("/myOrders", authMiddleware, getMyOrders);
router.post("/", authMiddleware,  createOrder);


export default router;