exports.contactController = (req, res) => {
  res.json({
    success: true,
    email: "support@example.com",
    phone: "+8801700000000"
  });
};