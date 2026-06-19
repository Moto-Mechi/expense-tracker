import { useNavigate } from "react-router-dom";

function DashboardButton() {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate("/dashboard")}
      className="dashboard-btn"
    >
      📊 Go to Dashboard
    </button>
  );
}

export default DashboardButton;