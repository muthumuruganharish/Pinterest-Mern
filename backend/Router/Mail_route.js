const express = require("express");
const router = express.Router();

const { verifyOtp } = require("../Controller/Otp_controller");

router.post("/verify-email", verifyOtp);

module.exports = router;