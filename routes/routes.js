const express = require("express");
const router = express.Router();

const { homeController } = require("../controllers/homeController");
const { aboutController } = require("../controllers/aboutController");
const { contactController } = require("../controllers/contactController");
const { servicesController } = require("../controllers/servicesController");
const { loginController } = require("../controllers/loginController");

router.get("/", homeController);
router.get("/about", aboutController);
router.get("/contact", contactController);
router.get("/services", servicesController);

router.post("/login", loginController);

module.exports = router;