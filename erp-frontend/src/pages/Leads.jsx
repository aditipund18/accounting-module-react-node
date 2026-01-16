import { useState } from "react";
import ERPTable from "../components/common/ERPTable";
import ConfirmDialog from "../components/common/ConfirmDialog";

const Leads = () => {
  // STEP 3.2 — Permission flags (BASIC)
  const canViewLeadsPage = true;
  const canAddLead = true;

  const [openConfirm, setOpenConfirm] = useState(false);

  // Permission check for page
  if (!canViewLeadsPage) {
    return <h2>Access Denied</h2>;
  }

  return (
    <div style={{ padding: "20px" }}>
      
      {/* ===== 1. PAGE HEADER ===== */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px"
        }}
      >
        <h1>Leads</h1>

        {canAddLead && (
          <button>Add Lead</button>
        )}
      </div>

      {/* ===== 2. FILTER SECTION (PLACEHOLDER) ===== */}
      <div
        style={{
          border: "1px dashed #999",
          padding: "15px",
          marginBottom: "20px"
        }}
      >
        Filters coming here
      </div>

      {/* ===== 3. TABLE SECTION ===== */}
      <div>
        <ERPTable />
      </div>

      {/* ===== CONFIRM DIALOG ===== */}
      <ConfirmDialog
        open={openConfirm}
        onConfirm={() => {
          setOpenConfirm(false);
          alert("Confirmed");
        }}
        onCancel={() => setOpenConfirm(false)}
      />

    </div>
  );
};

export default Leads;
