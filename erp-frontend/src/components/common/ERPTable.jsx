// src/components/common/ERPTable.jsx

const ERPTable = () => {
  return (
    <div style={{ marginTop: "20px" }}>
      <table
        border="1"
        width="100%"
        cellPadding="10"
        style={{ borderCollapse: "collapse" }}
      >
        <thead style={{ background: "#f0f0f0" }}>
          <tr>
            <th>Lead Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>John Doe</td>
            <td>john@example.com</td>
            <td>9876543210</td>
            <td>New</td>
            <td>Edit | Delete</td>
          </tr>

          <tr>
            <td>Jane Smith</td>
            <td>jane@example.com</td>
            <td>9123456780</td>
            <td>Contacted</td>
            <td>Edit | Delete</td>
          </tr>
        </tbody>
      </table>

      {/* Pagination Placeholder */}
      <div style={{ marginTop: "10px", textAlign: "right" }}>
        <small>Showing 1–2 of 50 records (pagination coming)</small>
      </div>
    </div>
  );
};

export default ERPTable;
