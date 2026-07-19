// function DashboardCard({
//   title,
//   count,
//   subtitle,
//   icon,
//   iconColor,
// }) {
//   return (
//     <div className="col-lg-3 col-md-6">

//       <div className="card shadow border-0 h-100">

//         <div className="card-body">

//           <div className="d-flex justify-content-between align-items-center">

//             <div>

//               <h6 className="text-muted">
//                 {title}
//               </h6>

//               <h2 className="fw-bold">
//                 {count}
//               </h2>

//               <small className="text-secondary">
//                 {subtitle}
//               </small>

//             </div>

//             <i className={`bi ${icon} ${iconColor} fs-1`}></i>

//           </div>

//         </div>

//       </div>

//     </div>
//   );
// }

// export default DashboardCard;
import "./DashboardCard.css";
function DashboardCard({
  title,
  count,
  subtitle,
  icon,
  iconColor,
}) {
  return (
    <div className="col-lg-3 col-md-6">
      <div
        className="card border-0 shadow-sm rounded-4 h-100 dashboard-card"
      >
        <div className="card-body">

          <div className="d-flex justify-content-between align-items-start">

            <div>
              <h6 className="text-uppercase text-muted fw-semibold mb-2">
                {title}
              </h6>

              <h2 className="fw-bold mb-1">
                {count}
              </h2>

              <small className="text-secondary">
                {subtitle}
              </small>
            </div>

            <div
              className={`rounded-circle bg-light d-flex align-items-center justify-content-center`}
              style={{
                width: "60px",
                height: "60px",
              }}
            >
              <i className={`bi ${icon} ${iconColor} fs-3`}></i>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}

export default DashboardCard;