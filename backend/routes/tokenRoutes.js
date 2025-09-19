// routes/tokenRoutes.js
const express = require("express");
const router = express.Router();
const tokenController = require("../controllers/tokenController");

// Generate a token
router.post("/generate", tokenController.generateToken);

// ✅ Get token status by token number
router.get("/status/:number", tokenController.getTokenStatus);

// (Optional) Update status manually
router.put("/status/:number", tokenController.updateTokenStatus);

module.exports = router;
