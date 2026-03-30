const router = require("express").Router();
const Application = require("../models/Application");
const auth = require("../middleware/auth");

// Apply
router.post("/apply/:jobId", auth, async (req, res) => {
  try {
    const app = new Application({
      userId: req.user.id,
      jobId: req.params.jobId
    });

    await app.save();
    res.json({ msg: "Applied successfully" });

  } catch (err) {
    res.status(400).json({ msg: "Already applied" });
  }
});

// View Applicants (Admin)
router.get("/applicants/:jobId", auth, async (req, res) => {
  if (req.user.role !== "admin")
    return res.status(403).json({ msg: "Access denied" });

  const apps = await Application.find({ jobId: req.params.jobId })
    .populate("userId", "name email");

  res.json(apps);
});

module.exports = router;