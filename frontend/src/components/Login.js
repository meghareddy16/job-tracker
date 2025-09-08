import React, { useState, useContext } from "react";
import { login } from "../services/authService";
import { AuthContext } from "../context/AuthContext";
import JobList from "./JobList";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const { setIsAuthenticated } = useContext(AuthContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login({ email, password });
      setIsAuthenticated(true);
      alert("Login successful!");
      navigate('/jobs');
      
    } catch (error) {
      alert("Invalid credentials!");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg shadow-md w-96"
      >
        <h2 className="text-xl font-bold mb-4">Login</h2>
        <input
          type="email"
          placeholder="Email"
          className="border p-2 w-full mb-3 rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          className="border p-2 w-full mb-3 rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button className="bg-blue-500 text-white p-2 w-full rounded hover:bg-blue-600">
          Login
        </button>
        <div className="flex-row">
          <a href='/register' className="text-blue-300 p-2 flex justify-content-end">Forgot password</a>
          <a href="/register" className="text-center p-2 hover:underline">Do not have an Account? Sign Up</a>
        </div>
      </form>
    </div>
  );
};

export default Login;
