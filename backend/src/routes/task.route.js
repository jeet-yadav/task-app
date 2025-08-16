import express from "express";

import {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
} from "../controllers/task.controller.js";
import { protectRoute } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/", protectRoute, createTask);

router.get("/", protectRoute, getTasks);

router.get("/:id", protectRoute, getTaskById);

router.put("/:id", protectRoute, updateTask);

router.delete("/:id", protectRoute, deleteTask);

// TODO - add admin task routes, and filtering routes for priorities

export default router;
