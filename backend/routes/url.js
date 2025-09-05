const express = require("express");
const router = express.Router();
const {
  generateShortURL,
  redirectToURL,
  getAnalytics,
  getURLs,
} = require("../controllers/urlController");
const { validateURL } = require("../middleware/validation");
const { authenticateUser } = require("../middleware/auth");

router.post("/", authenticateUser, validateURL, generateShortURL);
router.get("/analytics", authenticateUser, getURLs);
router.get("/analytics/:id", authenticateUser, getAnalytics);
router.get("/:id", redirectToURL);

module.exports = router;
