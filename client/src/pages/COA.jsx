import { useEffect, useState } from "react";

function COA() {
  const [accounts, setAccounts] = useState([]);
  const [name, setName] = useState("");
  const [type, setType] = useState("");

  // Load accounts
  useEffect(() => {
    fetch("http://localhost:5000/api/accounts")
      .then(res => res.json())
      .then(data => setAccounts(data));
  }, []);

  // Add account
  const addAccount = async () => {
    await fetch("http://localhost:5000/api/accounts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        account_name: name,
        account_type: type,
      }),
    });

    setName("");
    setType("");

    // Reload list
    const res = await fetch("http://localhost:5000/api/accounts");
    setAccounts(await res.json());
  };

  return (
    <div>
      <h3>Chart of Accounts</h3>

      <input
        placeholder="Account Name"
        value={name}
        onChange={e => setName(e.target.value)}
      />

      <input
        placeholder="Account Type"
        value={type}
        onChange={e => setType(e.target.value)}
      />

      <button onClick={addAccount}>Add Account</button>

      <table border="1" style={{ marginTop: 20 }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Type</th>
          </tr>
        </thead>
        <tbody>
          {accounts.map(a => (
            <tr key={a.id}>
              <td>{a.account_name}</td>
              <td>{a.account_type}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default COA;
