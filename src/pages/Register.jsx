import { Link } from "react-router-dom";
import { useState } from "react";
// import { Link } from "react-router-dom";
import { registerUser } from "../service/authService";
import { toast } from "react-toastify";



function Register() {
  const [loading, setLoading] = useState(false);
    const [registerData, setRegisterData] = useState({
  name: "",
  email: "",
  password: "",
});
const handleChange = (e) => {
  const { name, value } = e.target;

  setRegisterData({
    ...registerData,
    [name]: value,
  });
};

// const handleSubmit = (e) => {
//   e.preventDefault();

//   console.log(registerData);
// };
// const handleSubmit = async (e) => {
//   e.preventDefault();

//   try {
//     const response = await registerUser(registerData);

//     console.log("Registration Success:", response);
//   } catch (error) {
//     console.error("Registration Failed:", error);
//   }
// };

// const handleSubmit = async (e) => {
//   e.preventDefault();

//   try {
//     const response = await registerUser(registerData);

//     alert(response.message);

//     setRegisterData({
//       name: "",
//       email: "",
//       password: "",
//     });
//   } catch (error) {
//     alert(error.message);
//   }
// };

const handleSubmit = async (e) => {
  e.preventDefault();
  // const [loading, setLoading] = useState(false);

  if (!registerData.name.trim()) {
    toast.error("Name is required");
    return;
  }

  if (!registerData.email.trim()) {
     toast.error("Email is required");
    return;
  }

  if (!registerData.password.trim()) {
     toast.error("Password is required");
    return;
  }

  if (registerData.password.length < 6) {
     toast.error("Password must be at least 6 characters");
    return;
  }

  setLoading(true);

  try {
    const response = await registerUser(registerData);

    toast.success(response.message);

    setRegisterData({
      name: "",
      email: "",
      password: "",
    });
  } catch (error) {
    toast.error(error.message);
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-md">
        <h1 className="text-3xl font-bold text-center mb-6">
          Register
        </h1>

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block mb-2 font-medium">
              Name
            </label>
            <input
  type="text"
  name="name"
  value={registerData.name}
  onChange={handleChange}
  placeholder="Enter your name"
  className="w-full border border-gray-300 rounded-md p-3"
/>
          </div>

          <div className="mb-4">
            <label className="block mb-2 font-medium">
              Email
            </label>
            <input
  type="email"
  name="email"
  value={registerData.email}
  onChange={handleChange}
  placeholder="Enter your email"
  className="w-full border border-gray-300 rounded-md p-3"
/>
          </div>

          <div className="mb-6">
            <label className="block mb-2 font-medium">
              Password
            </label>
            <input
  type="password"
  name="password"
  value={registerData.password}
  onChange={handleChange}
  placeholder="Create a password"
  className="w-full border border-gray-300 rounded-md p-3"
/>
          </div>

          <button
  type="submit"
  disabled={loading}
  className="w-full bg-green-600 text-white py-3 rounded-md hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
>
  {loading ? "Registering..." : "Register"}
</button>
          <p className="text-center mt-4 text-gray-600">
  Already have an account?{" "}
  <Link
    to="/"
    className="text-blue-600 hover:underline"
  >
    Login
  </Link>
</p>
        </form>
      </div>
    </div>
  );
}

export default Register;