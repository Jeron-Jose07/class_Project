import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const registerdata = location.state;

  const [logindata, setLogindata] = useState({
    username: "",
    password: ""
  });

  function handleChange(e) {
    setLogindata({
      ...logindata,
      [e.target.name]: e.target.value
    });
  }

  function handlesubmit(e) {
    e.preventDefault();

    console.log("Register Data:", registerdata);
    console.log("Login Data:", logindata);

    if (!registerdata) {
      alert("Please Register First!");
      navigate("/register");
      return;
    }

    if (
      logindata.username.trim() === registerdata.name &&
      logindata.password === registerdata.password
    ) {
      alert("Login Success!");

      navigate("/dashboard", {
        state: registerdata
      });

    } else {
      alert("Invalid Credentials");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-100 to-indigo-100 px-4">

      <form
        onSubmit={handlesubmit}
        className="bg-white w-full max-w-md p-8 rounded-2xl shadow-xl"
      >

        <h1 className="text-3xl font-bold text-purple-700 text-center">
          RentEase
        </h1>

        <p className="text-center text-gray-500 mt-2 mb-8">
          Find your perfect rental home
        </p>

        <h2 className="text-xl font-bold mb-5">
          User Login
        </h2>

        <label className="block mb-2">
          Username
        </label>

        <input
          type="text"
          name="username"
          value={logindata.username}
          onChange={handleChange}
          placeholder="Enter your name"
          className="w-full border p-3 rounded-lg mb-4"
          required
        />

        <label className="block mb-2">
          Password
        </label>

        <input
          type="password"
          name="password"
          value={logindata.password}
          onChange={handleChange}
          placeholder="Enter your password"
          className="w-full border p-3 rounded-lg mb-6"
          required
        />

        <button
          type="submit"
          className="w-full bg-purple-700 text-white p-3 rounded-lg hover:bg-purple-900"
        >
          Login
        </button>

        <p className="text-center mt-5">
          Don't have an account?

          <button
            type="button"
            onClick={() => navigate("/register")}
            className="text-purple-700 ml-1 font-bold"
          >
            Register
          </button>
        </p>

        <button
          type="button"
          onClick={() => navigate("/adminlayout/admindashboard")}
          className="block mx-auto text-sm text-gray-500 mt-5 hover:text-purple-700"
        >
          Admin Login
        </button>

      </form>
    </div>
  );
}

export default Login;
