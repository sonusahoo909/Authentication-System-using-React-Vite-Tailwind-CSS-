import { useState } from "react";
import { Link } from "react-router-dom";
import { loginUser } from "../service/authService";
import { toast } from "react-toastify";

import { useNavigate } from "react-router-dom";
import { useEffect } from "react";




function Login() {

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
    const [loginData, setLoginData] = useState({
  email: "",
  password: "",
});

const handleChange = (e) => {
  const { name, value } = e.target;

  setLoginData({
    ...loginData,
    [name]: value,
  });
};
const navigate = useNavigate();
// const handleSubmit = (e) => {
//   e.preventDefault();

//   console.log(loginData);
// };
// const handleSubmit = async (e) => {
//   e.preventDefault();

//   try {
//     const response = await loginUser(loginData);

//     console.log("Login Success:", response);
//   } catch (error) {
//     console.error("Login Failed:", error);
//   }
// };
// const handleSubmit = async (e) => {
//   e.preventDefault();

//   try {
//     const response = await loginUser(loginData);

//     alert("Login Successful");

//     console.log(response.user);
//   } catch (error) {
//     alert(error.message);
//   }
// };

// const handleSubmit = async (e) => {
//   e.preventDefault();

//   try {
//     await loginUser(loginData);

//     alert("Login Successful");

//     navigate("/dashboard");
//   } catch (error) {
//     alert(error.message);
//   }
// };

const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);

  try {
  await loginUser(loginData);

  toast.success("Login Successful");
  navigate("/dashboard");
} catch (error) {
  toast.error(error.message);
} finally {
  setLoading(false);
}


  if (!loginData.email.trim()) {
    toast.error("Email is required");
    return;
  }

  if (!loginData.password.trim()) {
    toast.error("Password is required");
    return;
  }

  try {
    await loginUser(loginData);

    toast.success("Login Successful");
    navigate("/dashboard");
  } catch (error) {
    toast.error(error.message);
  }
};


useEffect(() => {
  const user = localStorage.getItem("currentUser");

  if (user) {
    navigate("/dashboard");
  }
}, [navigate]);
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-md">
        <h1 className="text-3xl font-bold text-center mb-6">
          Login
        </h1>

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block mb-2 font-medium">
              Email
            </label>
            <input
  type="email"
  name="email"
  value={loginData.email}
  onChange={handleChange}
  placeholder="Enter your email"
  className="w-full border border-gray-300 rounded-md p-3 outline-none focus:ring-2 focus:ring-blue-500"
/>
          </div>

          <div className="mb-6">
            <label className="block mb-2 font-medium">
              Password
            </label>
            <input
  type={showPassword ? "text" : "password"}
  name="password"
  value={loginData.password}
  onChange={handleChange}
  placeholder="Enter your password"
  className="w-full border border-gray-300 rounded-md p-3"
/>
<button
  type="button"
  onClick={() => setShowPassword(!showPassword)}
  className="text-sm text-blue-600 mt-2"
>
  {showPassword ? "Hide Password" : "Show Password"}
</button>
          </div>

          <button
  type="submit"
  disabled={loading}
  className="w-full bg-blue-600 text-white py-3 rounded-md hover:bg-blue-700"
>
  {loading ? "Logging in..." : "Login"}
</button>
          

<p className="text-center mt-4 text-gray-600">
  Don't have an account?{" "}
  <span className="text-blue-600 cursor-pointer hover:underline">
    <p className="text-center mt-4 text-gray-600">
  Don't have an account?{" "}
  <Link
    to="/register"
    className="text-blue-600 hover:underline"
  >
    Register
  </Link>
</p>
  </span>
</p>
        </form>
      </div>
    </div>
  );
}

export default Login;
