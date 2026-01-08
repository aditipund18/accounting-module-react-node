import { useEffect, useState } from "react";

function Ledger() {
  const [rows, setRows] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/ledger/1")
      .then(res => res.json())
      .then(data => setRows(data));
  }, []);

  return (
    <div>
      <h3>Ledger</h3>
      <table border="1">
        <thead>
          <tr>
            <th>Debit</th>
            <th>Credit</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              <td>{r.debit}</td>
              <td>{r.credit}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Ledger;
