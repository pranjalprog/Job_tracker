import { useState } from "react";

function AddJobModal({ onClose, onAdd , existingJob}) {
  const [company, setCompany] = useState(existingJob?.company || "");
  const [role, setRole] = useState(existingJob?.role || "");

  const handleSubmit = (e) => {
    e.preventDefault();

    onAdd({
      id: existingJob ? existingJob.id : Date.now(),
      company,
      role,
      status: existingJob?.status || "Applied",
    });

    onClose();
  };

  return (
    <div className="modal-backdrop-custom">
      <div className="modal-card">
        <h5>Add New Job</h5>

        <form onSubmit={handleSubmit}>
          <input
            className="form-control mb-3"
            placeholder="Company Name"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            required
          />

          <input
            className="form-control mb-3"
            placeholder="Role"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            required
          />

          <div className="d-flex justify-content-end gap-2">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button className="btn btn-warning fw-bold">Add</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddJobModal;
