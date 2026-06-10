const express = require("express");
const router = express.Router();

const {
  registerUser,
} = require("../controllers/user.controller");

router.get("/", (req, res) => {
  res.json({
    message: "Users route working",
  });
});

router.post("/register", registerUser);

module.exports = router;