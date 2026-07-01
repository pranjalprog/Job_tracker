function StatusBadge({ status, onChange }) {
  // Color logic based on status
  const getStyle = () => {
    if (status === "Applied") return { backgroundColor: "#fef3c7", color: "#92400e" };
    if (status === "Interview") return { backgroundColor: "#dbeafe", color: "#1e40af" };
    if (status === "Rejected") return { backgroundColor: "#fee2e2", color: "#991b1b" };
    return { backgroundColor: "#f1f5f9", color: "#475569" };
  };

  return (
    <select
      className="form-select form-select-sm status-dropdown"
      value={status}
      onChange={(e) => onChange(e.target.value)}
      style={{
        ...getStyle(),
        width: "120px",
        fontSize: "0.75rem",
        fontWeight: "800",
        borderRadius: "30px",
        textAlign: "center",
        cursor: "pointer",
        border: "none",
        padding: "5px 10px",
        appearance: "none" // Hides default arrow for cleaner look
      }}
    >
      <option value="Applied">Applied</option>
      <option value="Interview">Interview</option>
      <option value="Rejected">Rejected</option>
    </select>
  );
}

export default StatusBadge;