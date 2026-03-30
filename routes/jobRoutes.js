const router = require("express").Router();
const Job = require("../models/Job");
const auth = require("../middleware/auth");

// Create Job (Admin)
router.post("/", auth, async (req, res) => {
  if (req.user.role !== "admin")
    return res.status(403).json({ msg: "Access denied" });

  const job = new Job({
    ...req.body,
    createdBy: req.user.id
  });

  await job.save();
  res.json(job);
});

// Get Jobs
router.get("/", async (req, res) => {
  const jobs = await Job.find();
  res.json(jobs);
});

module.exports = router;