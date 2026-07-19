import { useNavigate } from "react-router-dom";

function AccessDenied() {

    const navigate = useNavigate();

    return (

        <div className="container text-center mt-5">

            <h1 className="text-danger">
                🚫 Access Denied
            </h1>

            <p className="mt-3">
                You don't have permission to access this page.
            </p>

            <button
                className="btn btn-primary"
                onClick={() => navigate("/dashboard")}
            >
                Back to Dashboard
            </button>

        </div>

    );

}

export default AccessDenied;