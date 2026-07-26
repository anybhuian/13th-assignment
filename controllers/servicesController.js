exports.servicesController = (req, res) => {
  res.json({
    success: true,
    services: [
      "Web Development",
      "Mobile App Development",
      "UI/UX Design"
    ]
  });
};