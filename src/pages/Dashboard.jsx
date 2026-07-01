import { useEffect, useState } from "react";
import axios from "axios";
import DashboardHeader from "../components/DashboardHeader";
import StatusBadge from "../components/StatusBadge";
import AddJobModal from "../components/AddJobModal";
import useDebounce from "../hooks/useDebounce";
import JobList from "../components/JobList";
import "./Dashboard.css";

function Dashboard() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [editJob, setEditJob] = useState(null);
  const debouncedSearch = useDebounce(search, 500);
  useEffect(() => {
    const savedJobs = localStorage.getItem("jobs");
    if (savedJobs) {
      setJobs(JSON.parse(savedJobs));
      setLoading(false);
    } else {
      fetchJobs();
    }
  }, []);

  useEffect(() => {
    if (jobs.length > 0) {
      localStorage.setItem("jobs", JSON.stringify(jobs));
    }
  }, [jobs]);

  const fetchJobs = async () => {
    try {
      const res = await axios.get("https://jsonplaceholder.typicode.com/posts");
      const techData = [
        { company: "Google", role: "SDE - I" }, { company: "Microsoft", role: "Frontend Engineer" },
        { company: "Amazon", role: "Backend Developer" }, { company: "Zomato", role: "Full Stack Dev" },
        { company: "Uber", role: "SDE Intern" }, { company: "Adobe", role: "Data Engineer" },
        { company: "Flipkart", role: "DevOps Engineer" }, { company: "PhonePe", role: "Software Engineer" },
        { company: "Atlassian", role: "Systems Architect" }
      ];

      const data = res.data.slice(0, 9).map((item, index) => ({
        id: item.id,
        company: techData[index].company,
        role: techData[index].role,
        status: ["Applied", "Interview", "Rejected"][index % 3],
      }));
      setJobs(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const addJob = (job) => {
    setJobs([job, ...jobs]);
  };
  const saveJob = (job) => {
  setJobs((prev) =>
    prev.some((j) => j.id === job.id)
      ? prev.map((j) => (j.id === job.id ? job : j))
      : [job, ...prev]
  );
};


  const updateStatus = (id, newStatus) => {
    setJobs(
      jobs.map((job) =>
        job.id === id ? { ...job, status: newStatus } : job
      )
    );
  };

  const deleteJob = (id) => {
    if (window.confirm("Are you sure you want to delete this application?")) {
      setJobs(jobs.filter((job) => job.id !== id));
    }
  };

  const filteredJobs = jobs.filter((job) => {
    const matchSearch =
      job.company.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
      job.role.toLowerCase().includes(debouncedSearch.toLowerCase());
    const matchStatus = filterStatus === "" || job.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const countStatus = (status) => jobs.filter((job) => job.status === status).length;

  if (loading) {
    return (
      <div className="loader-container">
        <div className="spinner-border text-warning" role="status"></div>
      </div>
    );
  }

  return (
    <div className="dashboard-wrapper">
      <div className="container-fluid px-md-5 py-4">
        <DashboardHeader onAddClick={() => setShowModal(true)} />

        <div className="row g-4 mt-1">
          <div className="col-lg-9">
          
            <div className="action-bar d-flex flex-wrap gap-3 mb-3 align-items-center">
              <div className="search-container flex-grow-1">
                <input
                  className="form-control custom-search-input"
                  placeholder="Search company or role..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <div className="filter-container">
                <select
                  className="form-select custom-status-filter"
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                >
                  <option value="">All Status</option>
                  <option>Applied</option>
                  <option>Interview</option>
                  <option>Rejected</option>
                </select>
              </div>

              <button className="btn-add-job-bookmark" onClick={() => setShowModal(true)}>
                + Add Job
              </button>
            </div>

            <div className="glass-table-card shadow-lg">
              <div className="table-top-header d-flex justify-content-between align-items-center">
                <h5 className="m-0 fw-bold header-title text-dark">Recent Applications</h5>
                <span className="badge rounded-pill total-found-badge">{filteredJobs.length} Found</span>
              </div>
                   {filteredJobs.length === 0 && (
            <div className="text-center py-5 text-muted">
               <h5>No applications found</h5>
                  <p>Start by adding your first job application.</p>
            </div>
           )}

              <div className="table-responsive">
                <table className="table custom-dashboard-table align-middle mb-0">
                  <thead>
                    <tr>
                      <th className="text-center">#</th>
                      <th>COMPANY</th>
                      <th>ROLE</th>
                      <th className="text-center">STATUS</th>
                      <th className="text-center">ACTION</th>
                    </tr>
                  </thead>
                  <tbody>
                    
                    {filteredJobs.map((job, index) => (
                      <tr key={job.id || index}>
                        <td className="text-center fw-bold index-col">{index + 1}</td>
                        <td className="company-col">{job.company}</td>
                        <td className="role-col">{job.role}</td>
                        <td className="text-center">
                          <StatusBadge
                            status={job.status}
                            onChange={(newStatus) => updateStatus(job.id, newStatus)}
                          />
                        </td>
                        <td className="text-center">
                          <button
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => deleteJob(job.id)}
                          >
                            Delete
                          </button>
                          <button
  className="btn btn-sm btn-outline-primary"
  onClick={() => {setEditJob(job);
  setShowModal(true);
  }}
>
  Edit
</button>

                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="col-lg-3">
            <div className="stats-sidebar-container">
              <div className="modern-stat-box applied">
                <p className="stat-label-text">Total Applied</p>
                <h2 className="stat-value-number">{countStatus("Applied")}</h2>
              </div>
              <div className="modern-stat-box interview">
                <p className="stat-label-text">Interviews</p>
                <h2 className="stat-value-number">{countStatus("Interview")}</h2>
              </div>
              <div className="modern-stat-box rejected">
                <p className="stat-label-text">Rejected</p>
                <h2 className="stat-value-number">{countStatus("Rejected")}</h2>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showModal && (
        <AddJobModal
          onClose={() => {
            setShowModal(false);
            setEditJob(null);}}
          onAdd={saveJob}
          existingJob={editJob}
        />
      )}
    </div>
  );
}

export default Dashboard;