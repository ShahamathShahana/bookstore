import express from "express";
import { addBook, getBooks, deleteBook, updateBook } from "../controllers/bookController.js";
import { authMiddleware, adminMiddleware } from "../middleware/auth.js";

const router = express.Router();

router.get("/", getBooks);
router.post("/", authMiddleware, adminMiddleware, addBook);
router.put("/:id", authMiddleware, adminMiddleware, updateBook);
router.delete("/:id", authMiddleware, adminMiddleware, deleteBook);

export default router;