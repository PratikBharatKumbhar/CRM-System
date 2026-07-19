// import { Navigate } from "react-router-dom";

// function ProtectedRoute({ children }) {

//     const token = localStorage.getItem("token");

//     if (!token) {
//         return <Navigate to="/" replace />;
//     }

//     return children;
// }

// export default ProtectedRoute;

import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, roles }) {

    const token = localStorage.getItem("token");

    const user = JSON.parse(localStorage.getItem("user"));

    // Not Logged In
    if (!token) {
        return <Navigate to="/" replace />;
    }

    // Role Check
    if (
        roles &&
        (!user || !roles.includes(user.role))
    ) {
        return <Navigate to="/access-denied" replace />;
    }

    return children;
}

export default ProtectedRoute;