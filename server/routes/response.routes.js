import express from "express";

import {
  submitResponse,
  getResponsesByFormId,
  deleteResponse,
} from "../controllers/response.controller.js";

const router = express.Router();

router.post("/", submitResponse);

router.get("/:formId", getResponsesByFormId);

router.delete("/:id", deleteResponse);

export default router;