const express = require("express");
const router = express.Router();
const pool = require("../db");

router.post("/", async (req, res) => {
  const { entry_date, description, lines } = req.body;

  let totalDebit = 0;
  let totalCredit = 0;

  lines.forEach(l => {
    totalDebit += Number(l.debit || 0);
    totalCredit += Number(l.credit || 0);
  });

  if (totalDebit !== totalCredit) {
    return res.status(400).json({ error: "Debit and Credit not balanced" });
  }

  const entry = await pool.query(
    "INSERT INTO journal_entries (entry_date, description) VALUES ($1,$2) RETURNING id",
    [entry_date, description]
  );

  for (let l of lines) {
    await pool.query(
      "INSERT INTO journal_entry_lines (journal_entry_id, account_id, debit, credit) VALUES ($1,$2,$3,$4)",
      [entry.rows[0].id, l.account_id, l.debit, l.credit]
    );
  }

  res.json({ message: "Journal Entry Created" });
});

module.exports = router;
