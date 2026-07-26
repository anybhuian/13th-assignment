const jwt = require("jsonwebtoken");

exports.loginController = (req, res) => {
  const { email, password } = req.body;

  if (
    email === "student@example.com" &&
    password === "123456"
  ) {
    const token = jwt.sign(
      { email },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    return res.json({
      success: true,
      message: "Login Successful",
      token
    });
  }

  return res.status(401).json({
    success: false,
    message: "Invalid Email or Password"
  });
};