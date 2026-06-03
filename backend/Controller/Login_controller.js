const userData = require("../Model/UserSignup");
const transporter = require("../Utils/Mailer");

let GeneratedOtp = null;

const Login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const dataExists = await userData.findOne({ email });

    if (!dataExists) {
      return res.status(400).json({
        message: "Email not found",
      });
    }

    if (password !== dataExists.password) {
      return res.status(400).json({
        message: "Wrong password",
      });
    }

    // Generate OTP
    GeneratedOtp = Math.floor(
      100000 + Math.random() * 900000
    );
    global.GeneratedOtp = GeneratedOtp;

    

    // Send OTP Email
    await transporter.sendMail({
      from: process.env.EMAIL,
      to: email,
      subject: "Pinterest OTP Verification",
      text: `Your OTP is ${GeneratedOtp}`,
    });

    res.status(200).json({
      message: "OTP Sent Successfully",
    });

  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

module.exports = {
  Login,
  GeneratedOtp,
};