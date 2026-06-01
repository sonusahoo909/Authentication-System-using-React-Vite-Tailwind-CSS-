// import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";



function Dashboard() {
  const user = JSON.parse(localStorage.getItem("currentUser"));

  return (
    <>
      <Navbar />

      <div className="min-h-[calc(100vh-72px)] bg-gray-100 flex items-center justify-center">
        <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md text-center">
          <h1 className="text-3xl font-bold mb-4">
            Welcome Back 👋
          </h1>

          <p className="text-xl font-semibold text-gray-800">
            {user?.name}
          </p>

          <p className="text-gray-500 mt-2">
            {user?.email}
          </p>
        </div>
      </div>
    </>
  );
}

export default Dashboard;