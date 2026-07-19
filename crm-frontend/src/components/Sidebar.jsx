import { NavLink } from "react-router-dom";

function Sidebar() {
    const user = JSON.parse(localStorage.getItem("user"));
  return (
    <div
      className="bg-dark text-white p-3"
      style={{
        width: "250px",
        minHeight: "100vh",
      }}
    >
      <h3 className="mb-4">CRM</h3>

      <ul className="nav flex-column">

        <li className="nav-item">
          <NavLink to="/dashboard" className="nav-link text-white">
            📊 Dashboard
          </NavLink>
        </li>

        <li className="nav-item">
          <NavLink to="/customers" className="nav-link text-white">
            👥 Customers
          </NavLink>
        </li>

        <li className="nav-item">
          <NavLink to="/leads" className="nav-link text-white">
            📞 Leads
          </NavLink>
        </li>

        <li className="nav-item">
          <NavLink to="/opportunities" className="nav-link text-white">
            💼 Opportunities
          </NavLink>
        </li>

        <li className="nav-item">
          <NavLink to="/tasks" className="nav-link text-white">
            ✅ Tasks
          </NavLink>
        </li>

        {user?.role === "ADMIN" && (
    <li className="nav-item">
        <NavLink
            to="/users"
            className="nav-link text-white"
        >
            👥 Users
        </NavLink>
    </li>
)}

        <li className="nav-item">
          <NavLink to="/profile" className="nav-link text-white">
            👤 Profile
          </NavLink>
        </li>

      </ul>
    </div>
  );
}

export default Sidebar;