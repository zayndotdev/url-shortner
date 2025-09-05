// const express = require("express");
// const {
//   handleUserSignup,
//   handleUserLogin,
//   handleUserLogout,
//   handleGetCurrentUser,
// } = require("../controllers/user");

// const router = express.Router();

// router.post("/signup", handleUserSignup);
// router.post("/login", handleUserLogin);
// router.post("/logout", handleUserLogout);
// router.get("/get-user", handleGetCurrentUser);

// module.exports = router;

const express = require("express");
const router = express.Router();
const {
  signup,
  login,
  logout,
  getCurrentUser,
} = require("../controllers/userController");
const { validateSignup, validateLogin } = require("../middleware/validation");
const { authenticateUser } = require("../middleware/auth");

router.post("/signup", validateSignup, signup);
router.post("/login", validateLogin, login);
router.post("/logout", logout);
router.get("/me", authenticateUser, getCurrentUser);

module.exports = router;
