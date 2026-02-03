const express = require("express");
const router = express.Router();
const db = require("../db");

router.get("/", async (req, res) => {
  try {
    const [[total]] = await db.query(
      "SELECT COUNT(*) AS total FROM users"
    );

    const [[admin]] = await db.query(
      "SELECT COUNT(*) AS admin FROM users WHERE role='admin'"
    );

    const [[user]] = await db.query(
      "SELECT COUNT(*) AS user FROM users WHERE role='user'"
    );

    res.json({
      total: total.total,
      admin: admin.admin,
      user: user.user
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
