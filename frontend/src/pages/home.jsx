import { Navigate } from "react-router-dom";

function Home() {
    const token = localStorage.getItem("token");

    if (!token) {
        return <Navigate to="/synapse/auth" replace />;
    }

    return (
        <div>
            <h1>This is the home page</h1>
        </div>
    );
}