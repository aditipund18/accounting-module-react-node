// src/components/common/ConfirmDialog.jsx

const ConfirmDialog = ({ open, onConfirm, onCancel }) => {
  if (!open) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        backgroundColor: "rgba(0,0,0,0.4)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000
      }}
    >
      <div
        style={{
          background: "#fff",
          padding: "20px",
          borderRadius: "6px",
          width: "300px",
          textAlign: "center"
        }}
      >
        <h3>Confirm Action</h3>
        <p>Are you sure you want to continue?</p>

        <div style={{ marginTop: "20px" }}>
          <button onClick={onConfirm} style={{ marginRight: "10px" }}>
            Yes
          </button>
          <button onClick={onCancel}>
            No
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDialog;
