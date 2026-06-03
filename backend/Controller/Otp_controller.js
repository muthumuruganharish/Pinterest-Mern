const verifyOtp = async (req, res) => {
  try {
    const { otp } = req.body;

    

    if (Number(otp) === global.GeneratedOtp) {
      return res.status(200).json({
        message: "Successfully Logged In",
      });
    }

    return res.status(400).json({
      message: "Invalid OTP",
    });
  } catch (err) {
    return res.status(500).json({
      message: "Server Error",
    });
  }
};

module.exports = { verifyOtp };