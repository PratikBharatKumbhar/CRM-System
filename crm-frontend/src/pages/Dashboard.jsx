import { useEffect, useState } from "react";
import api from "../services/api";
import DashboardCard from "../components/DashboardCard";
import LeadPieChart from "../components/LeadPieChart";
import TaskPieChart from "../components/TaskPieChart";


function Dashboard() {

  const [dashboard, setDashboard] = useState({
    totalCustomers: 0,
    totalLeads: 0,
    totalOpportunities: 0,
    totalTasks: 0,

    pendingTasks: 0,
    completedTasks: 0,

    newLeads: 0,
    qualifiedLeads: 0,
    contactedLeads: 0,
    lostLeads: 0,
  });

  const fetchDashboard = async () => {

    try {

      const response = await api.get("/dashboard");

      console.log("Dashboard Data:", response.data);

      setDashboard(response.data);

    } catch (error) {

      console.error(error);

    }

  };

  useEffect(() => {

    fetchDashboard();

  }, []);

  const cards = [
  {
    title: "Customers",
    count: dashboard.totalCustomers,
    subtitle: "Total Registered Customers",
    icon: "bi-people-fill",
    iconColor: "text-primary",
  },
  {
    title: "Leads",
    count: dashboard.totalLeads,
    subtitle: "Potential Customers",
    icon: "bi-person-lines-fill",
    iconColor: "text-success",
  },
  {
    title: "Opportunities",
    count: dashboard.totalOpportunities,
    subtitle: "Active Sales Opportunities",
    icon: "bi-briefcase-fill",
    iconColor: "text-warning",
  },
  {
    title: "Tasks",
    count: dashboard.totalTasks,
    subtitle: "Assigned Tasks",
    icon: "bi-check2-square",
    iconColor: "text-danger",
  },
];

  return (

    <div
  className="container-fluid py-4 px-4 min-vh-100"
  style={{ backgroundColor: "#f5f7fb" }}
>

      <div className="d-flex justify-content-between align-items-center mb-4">
    <div>
        <h2 className="fw-bold mb-1">
            Dashboard
        </h2>

        <p className="text-muted mb-0">
            Welcome back! Here's an overview of your CRM.
        </p>
    </div>

    <span className="badge rounded-pill bg-primary fs-6 px-3 py-2">
        CRM System
    </span>
</div>

      {/* Dashboard Cards */}

      <div className="row g-4">

        

       

  {cards.map((card, index) => (

    <DashboardCard
      key={index}
      title={card.title}
      count={card.count}
      subtitle={card.subtitle}
      icon={card.icon}
      iconColor={card.iconColor}
    />

  ))}



      </div>

      {/* Second Row */}

      <div className="row mt-4">

        {/* Task Summary */}

        <div className="col-lg-6">

          <div className="card shadow-sm border-0 rounded-4 h-100">

            <div className="card-body">

              <h5 className="fw-bold mb-4">
    <i className="bi bi-list-check text-success me-2"></i>
    Task Summary
</h5>

              <div className="mb-4">

    <div className="d-flex justify-content-between">

        <span>Completed Tasks</span>

        <strong>{dashboard.completedTasks}</strong>

    </div>

   <div
    className="progress mt-2 rounded-pill"
    style={{ height: "10px" }}
>

        <div
            className="progress-bar bg-success"
            style={{
                width: `${
                    dashboard.totalTasks === 0
                        ? 0
                        : (dashboard.completedTasks /
                           dashboard.totalTasks) * 100
                }%`
            }}
        ></div>

    </div>

</div>

<div>

    <div className="d-flex justify-content-between">

        <span>Pending Tasks</span>

        <strong>{dashboard.pendingTasks}</strong>

    </div>

    <div
    className="progress mt-2 rounded-pill"
    style={{ height: "10px" }}
>

        <div
            className="progress-bar bg-warning"
            style={{
                width: `${
                    dashboard.totalTasks === 0
                        ? 0
                        : (dashboard.pendingTasks /
                           dashboard.totalTasks) * 100
                }%`
            }}
        ></div>

    </div>

</div>
<hr className="my-4" />

<h5 className="fw-bold mb-3">
    <i className="bi bi-bar-chart-fill text-danger me-2"></i>
    Task Distribution
</h5>

<div className="d-flex justify-content-center">
    <TaskPieChart dashboard={dashboard} />
</div>

            </div>

          </div>

        </div>

        {/* Lead Summary */}

        <div className="col-lg-6">

          <div className="card shadow-sm border-0 rounded-4 h-100">

            <div className="card-body">

              <h5 className="fw-bold mb-4">
    <i className="bi bi-person-lines-fill text-primary me-2"></i>
    Lead Summary
</h5>

              <div className="d-flex justify-content-between align-items-center mb-3">

    <span>

        New Leads

    </span>

    <span className="badge rounded-pill bg-primary px-3 py-2">

        {dashboard.newLeads}

    </span>

</div>

              <div className="d-flex justify-content-between align-items-center mb-3">

    <span>

        Qualified

    </span>

    <span className="badge bg-success px-3 py-2">

        {dashboard.qualifiedLeads}

    </span>

</div>

              <div className="d-flex justify-content-between align-items-center mb-3">

    <span>

        Contacted

    </span>

    <span className="badge bg-warning text-dark px-3 py-2">

        {dashboard.contactedLeads}

    </span>

</div>

             <div className="d-flex justify-content-between align-items-center">

    <span>

        Lost

    </span>

    <span className="badge bg-danger px-3 py-2">

        {dashboard.lostLeads}

    </span>

</div>
<hr className="my-4" />

<h5 className="fw-bold mb-3">
    <i className="bi bi-pie-chart-fill text-warning me-2"></i>
    Lead Distribution
</h5>

<div className="d-flex justify-content-center">
    <LeadPieChart dashboard={dashboard} />
</div>

            </div>

          </div>

        </div>
      {/* <div className="row mt-4">

    <div className="col-lg-6">

        <div className="card shadow-sm border-0 rounded-4 h-100">

            <div className="card-body">

                <h5 className="fw-bold mb-4">
    <i className="bi bi-pie-chart-fill text-warning me-2"></i>
    Lead Distribution
</h5>

                <LeadPieChart
                    dashboard={dashboard}
                />

            </div>

        </div>

    </div>

    <div className="col-lg-6">

        <div className="card shadow-sm border-0 rounded-4 h-100">

            <div className="card-body">

                <h5 className="fw-bold mb-4">
    <i className="bi bi-bar-chart-fill text-danger me-2"></i>
    Task Distribution
</h5>

                <TaskPieChart
                    dashboard={dashboard}
                />

            </div>

        </div>

    </div>

</div> */}

      </div>

    </div>

  );

}

export default Dashboard;