import { useNavigate } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

function DashboardHeader() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="d-flex justify-content-between align-items-center mb-4">
      <h3>My Job Applications</h3>

      <div className="d-flex gap-2 align-items-center">
        <ThemeToggle />

        <button
          className="btn btn-outline-danger btn-sm"
          onClick={logout}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default DashboardHeader;
