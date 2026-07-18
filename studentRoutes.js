const express = require("express");
const router = express.Router();

const studentController = require("../controllers/studentController");
const verifyToken = require("../middleware/authMiddleware");

router.post("/register", studentController.register);
router.post("/login", studentController.login);
router.get("/profile", verifyToken, (req, res) => {

    res.json({
        message: "Profile Access Granted",
        student: req.student
    });

});

router.get("/all", studentController.getStudents);

router.get("/:id", studentController.getStudent);

router.put("/:id", studentController.updateStudent);

router.delete("/:id", studentController.deleteStudent);


module.exports = router;