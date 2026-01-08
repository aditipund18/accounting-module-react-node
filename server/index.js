const express = require("express");
const pool = require("./db");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Accounting backend is working!");
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});
const accounts = require("./routes/accounts");
const journalEntries = require("./routes/journalEntries");
const ledger = require("./routes/ledger");

app.use("/api/accounts", accounts);
app.use("/api/journal-entries", journalEntries);
app.use("/api/ledger", ledger);
