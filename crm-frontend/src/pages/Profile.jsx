import { useEffect, useState } from "react";
import { getProfile } from "../services/profileService";
import EditProfileModal from "../components/EditProfileModal";

function Profile() {

    const [user, setUser] = useState(null);

    const [loading, setLoading] = useState(false);

    const [showModal, setShowModal] = useState(false);

    const fetchProfile = async () => {

        try {

            setLoading(true);

            const response = await getProfile();

            setUser(response.data);

        } catch (error) {

            console.error(error);

        } finally {

            setLoading(false);

        }

    };

    useEffect(() => {

        fetchProfile();

    }, []);

    if (loading) {

        return (
            <div className="spinner-border text-primary m-4"></div>
        );

    }

    if (!user) {

        return <h3>No User Found</h3>;

    }

    return (

        <div
    className="container-fluid p-5 min-vh-100"
    style={{
        background: "linear-gradient(to right, #f8f9fa, #eef3ff)"
    }}
>

           <div className="text-center mb-4">

    <h2 className="fw-bold mb-1">
        My Profile
    </h2>

    <p className="text-muted">
        View and manage your account information.
    </p>

</div>

            <div className="d-flex justify-content-center">

    <div
        className="card border-0 rounded-4 shadow-lg"
        style={{
    maxWidth: "620px",
    width: "100%"
}}
    >
        
    
    <div className="card-body">

        <div className="text-center mb-4">

            <div
                className="rounded-circle bg-primary text-white d-inline-flex justify-content-center align-items-center"
                style={{
                   width: "120px",
height: "120px",
fontSize: "46px",
boxShadow: "0 8px 20px rgba(13,110,253,.25)",
                    fontWeight: "bold"
                }}
            >

                {user.firstName.charAt(0)}
                {user.lastName.charAt(0)}

            </div>

            <h3 className="mt-4 mb-2">

                {user.firstName} {user.lastName}

            </h3>

           <span
    className={`badge rounded-pill px-4 py-2 ${
        user.role === "ADMIN"
            ? "bg-danger"
            : user.role === "MANAGER"
            ? "bg-primary"
            : "bg-success"
    }`}
>
    {user.role}
</span>

        </div>

       <div className="mt-4">

    <div className="row mb-3">

        <div className="col-4 fw-bold">

            📧 Email

        </div>

        <div className="col-8">

            {user.email}

        </div>

    </div>

    <hr />

    <div className="row mb-3">

        <div className="col-4 fw-bold">

            📱 Phone

        </div>

        <div className="col-8">

            {user.phone}

        </div>

    </div>

    <hr />

    

    

    <div className="row">

        <div className="col-4 fw-bold">

            🟢 Status

        </div>

        <div className="col-8">

            <span
    className={`badge rounded-pill px-3 py-2 ${
                    user.active
                        ? "bg-success"
                        : "bg-danger"
                }`}
            >

                {user.active
                    ? "Active"
                    : "Inactive"}

            </span>

        </div>

    </div>

</div>

        <div className="text-center mt-4">

   <button
    className="btn btn-primary px-4 rounded-pill"
    onClick={() => setShowModal(true)}
>
    <i className="bi bi-pencil-square me-2"></i>
    Edit Profile
</button>

</div>

    </div>

</div>

        </div>
        <EditProfileModal
    show={showModal}
    handleClose={() => setShowModal(false)}
    user={user}
    refreshProfile={fetchProfile}
/>
        </div>

    );

}

export default Profile;