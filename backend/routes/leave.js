const express = require("express");
const Leave = require("../models/Leave");
const User = require("../models/User");
const { protect, authorize } = require("../middleware/auth");

const router = express.Router();

// Count days between two dates (inclusive)
const countDays = (start, end) => {
  const ms = new Date(end) - new Date(start);
  return Math.floor(ms / (1000 * 60 * 60 * 24)) + 1;
};

// POST /api/leave/apply (EMPLOYEE only)
router.post("/apply", protect, authorize("EMPLOYEE"), async (req, res) => {
  try {
    const { startDate, endDate, reason } = req.body;
    if (new Date(endDate) < new Date(startDate)) {
      return res.status(400).json({ message: "End date must be after start date" });
    }

    const days = countDays(startDate, endDate);
    const user = await User.findById(req.user.id);

    // BUSINESS RULE: reject if balance is insufficient
    if (user.leaveBalance < days) {
      return res.status(400).json({
        message: `Insufficient balance. You have ${user.leaveBalance} days, requested ${days}`,
      });
    }

    const leave = await Leave.create({
      employee: req.user.id, startDate, endDate, days, reason,
    });
    res.status(201).json(leave);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/leave/my (EMPLOYEE sees own requests)
router.get("/my", protect, authorize("EMPLOYEE"), async (req, res) => {
  try {
    const leaves = await Leave.find({ employee: req.user.id }).sort({ createdAt: -1 });
    const user = await User.findById(req.user.id);
    res.json({ leaveBalance: user.leaveBalance, leaves });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/leave/all (MANAGER sees all requests)
router.get("/all", protect, authorize("MANAGER"), async (req, res) => {
  try {
    const leaves = await Leave.find()
      .populate("employee", "name email")
      .sort({ createdAt: -1 });
    res.json(leaves);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PATCH /api/leave/:id/approve (MANAGER only)
router.patch("/:id/approve", protect, authorize("MANAGER"), async (req, res) => {
  try {
    const leave = await Leave.findById(req.params.id);
    if (!leave) return res.status(404).json({ message: "Leave not found" });
    if (leave.status !== "PENDING") {
      return res.status(400).json({ message: "Only pending requests can be approved" });
    }

    // BUSINESS RULE: validate balance again before approval
    const employee = await User.findById(leave.employee);
    if (employee.leaveBalance < leave.days) {
      return res.status(400).json({ message: "Employee has insufficient leave balance" });
    }

    employee.leaveBalance -= leave.days; // update balance in DB
    await employee.save();

    leave.status = "APPROVED";
    await leave.save();
    res.json(leave);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PATCH /api/leave/:id/reject (MANAGER only)
router.patch("/:id/reject", protect, authorize("MANAGER"), async (req, res) => {
  try {
    const leave = await Leave.findById(req.params.id);
    if (!leave) return res.status(404).json({ message: "Leave not found" });
    if (leave.status !== "PENDING") {
      return res.status(400).json({ message: "Only pending requests can be rejected" });
    }
    leave.status = "REJECTED";
    await leave.save();
    res.json(leave);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;