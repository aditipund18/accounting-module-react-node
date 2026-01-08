const express = require("express");
const router = express.Router();
const pool = require("../db");

router.get("/:accountId", async (req, res) => {
  const { accountId } = req.params;

  const result = await pool.query(
    "SELECT * FROM journal_entry_lines WHERE account_id = $1",
    [accountId]
  );

  res.json(result.rows);
});

module.exports = router;
