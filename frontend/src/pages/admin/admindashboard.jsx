
import { Link } from "react-router-dom";

function Admindashboard() {
    return (
        <div className="min-h-screen bg-slate-100 p-8">

            <h1 className="text-3xl font-bold text-gray-800">
                Admin Dashboard
            </h1>

            <p className="mt-2 text-gray-600">
                Welcome to the Admin Dashboard
            </p>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">

                <Link
                    to="/tasks"
                    className="rounded-xl bg-white p-6 shadow hover:shadow-lg"
                >
                    <h2 className="text-xl font-semibold">
                        Manage Tasks
                    </h2>

                    <p className="mt-2 text-gray-600">
                        View all tasks and assign tasks to users.
                    </p>

                    <p className="mt-4 text-blue-600">
                        View Tasks →
                    </p>
                </Link>

                <Link
                    to="/admin/userdetails"
                    className="rounded-xl bg-white p-6 shadow hover:shadow-lg"
                >
                    <h2 className="text-xl font-semibold">
                        Manage Users
                    </h2>
                    <p className="mt-2 text-gray-600">
                        View registered users.
                    </p>
                 <p className="mt-4 text-blue-600">
                        View Users →
                    </p>
                </Link>

            </div>
        </div>
    );
}

export default Admindashboard;
