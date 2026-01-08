import { useState } from "react";

function Journal() {
  const [error, setError] = useState("");

  const submit = async () => {
    const res = await fetch("http://localhost:5000/api/journal-entries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        date: "2026-01-08",
        description: "Test Entry",
        lines: [
          { account_id: 1, debit: 100, credit: 0 },
          { account_id: 2, debit: 0, credit: 100 }
        ]
      }),
    });

    if (!res.ok) {
      const data = await res.json();
      setError(data.error);
    } else {
      setError("Saved successfully");
    }
  };

  return (
    <div>
      <h3>Journal Entry</h3>
      <button onClick={submit}>Submit Entry</button>
      <p>{error}</p>
    </div>
  );
}

export default Journal;
