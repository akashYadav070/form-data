import express from "express";

import {
  createForm,
  getAllForms,
  getSingleForm,
  updateForm,
  deleteForm,
} from "../controllers/form.controller.js";

const router = express.Router();

// Create Form
router.post("/", createForm);

// Get All Forms
router.get("/", getAllForms);

// Get Single Form
router.get("/:id", getSingleForm);

// Update Form
router.put("/:id", updateForm);

// Delete Form
router.delete("/:id", deleteForm);

export default router;