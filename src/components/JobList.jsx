import { useState } from "react";

function JobList({ jobs }) {
  const jobsPerPage = 5;
  const [currentPage, setCurrentPage] = useState(1);

  const lastIndex = currentPage * jobsPerPage;
  const firstIndex = lastIndex - jobsPerPage;
  const currentJobs = jobs.slice(firstIndex, lastIndex);

  const totalPages = Math.ceil(jobs.length / jobsPerPage);

  return (
    <>
      {currentJobs.map((job) => (
        <div key={job.id} className="job-card">
          <h5>{job.company}</h5>
          <p>{job.role}</p>
        </div>
      ))}

      <div className="d-flex gap-2 mt-3">
        {[...Array(totalPages)].map((_, i) => (
          <button
            key={i}
            className={`btn btn-sm ${
              currentPage === i + 1 ? "btn-dark" : "btn-outline-dark"
            }`}
            onClick={() => setCurrentPage(i + 1)}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </>
  );
}

export default JobList;
