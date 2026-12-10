
import { Link, Outlet } from "react-router-dom";

function Adminlayout() {
    return (
        <>
            <div className="p-4">
                <h1 className="text-2xl font-bold">
                    Admin Panel
                </h1>

                <nav className="flex gap-6 mt-4">
                    <Link to="/admin/admindashboard">
                        Admin Dashboard
                    </Link>

                    <Link to="/admin/userdetails">
                        User Details
                    </Link>

                    <Link to="/admin/settings">
                        Settings
                    </Link>

                    <Link to="/tasks">
                        Tasks
                    </Link>
                </nav>
            </div>

            <Outlet />
        </>
    );
}

export default Adminlayout;
