// import api from "./api";

// export const registerUser = async (userData) => {
//   const response = await api.post("/auth/register", userData);
//   return response.data;
// };

// export const loginUser = async (userData) => {
//   const response = await api.post("/auth/login", userData);
//   return response.data;
// };

export const registerUser = async (userData) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const users = JSON.parse(localStorage.getItem("users")) || [];

      const userExists = users.find(
        (user) => user.email === userData.email
      );

      if (userExists) {
        reject({
          message: "User already exists",
        });
        return;
      }

      users.push(userData);
      localStorage.setItem("users", JSON.stringify(users));

      resolve({
        success: true,
        message: "Registration Successful",
      });
    }, 1000);
  });
};

export const loginUser = async (loginData) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const users = JSON.parse(localStorage.getItem("users")) || [];

      const user = users.find(
        (u) =>
          u.email === loginData.email &&
          u.password === loginData.password
      );

      if (!user) {
        reject({
          message: "Invalid Email or Password",
        });
        return;
      }

      localStorage.setItem("currentUser", JSON.stringify(user));

      resolve({
        success: true,
        user,
      });
    }, 1000);
  });
};