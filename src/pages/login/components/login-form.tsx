import React, { useState } from "react";
import type { LoginTypeProps } from "../models";
import { adminLoginAPI, userLoginAPI } from "../../../api/login/login-form-data";
import { useNavigate } from "react-router-dom";

const LoginForm: React.FC<LoginTypeProps> = ({ type }) => {
  const [adminId, setAdminId] = useState("");
  const [tenantName, setTenantId] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);  // <-- Add error state

  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null); // Clear error on new attempt

    try {
      let response;

      if (type === "admin") {
        console.log("Admin Login Data:", { adminId, password });
        response = await adminLoginAPI({ data: { adminId, password } });
      } else if (type === "user") {
        console.log("User Login Data:", { tenantName, username, password });
        response = await userLoginAPI({ data: { tenantName, username, password } });
      }

      if (response) {
        navigate("/");
      } else {
        setErrorMessage("Login failed. Please check your credentials.");
      }
    } catch (error: any) {
      console.error("Login error:", error);
      // Set a user-friendly error message
      if (error.response) {
        // Server responded with a status outside 2xx
        setErrorMessage(`Login failed: ${error.response.data.message || error.response.statusText}`);
      } else if (error.request) {
        // Request was made but no response received (server unreachable)
        setErrorMessage("Server unreachable. Please try again later.");
      } else {
        // Something else happened
        setErrorMessage("An unexpected error occurred.");
      }
    }
  };

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      {errorMessage && (
        <div className="text-red-600 font-semibold mb-4">{errorMessage}</div>
      )}

      {type === "admin" && (
        <div>
          <label className="block text-gray-700 font-medium mb-2">Email</label>
          <input
            type="email"
            value={adminId}
            onChange={(e) => setAdminId(e.target.value)}
            placeholder="Enter your email"
            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>
      )}

      {type === "user" && (
        <>
          <div>
            <label className="block text-gray-700 font-medium mb-2">Tenant ID</label>
            <input
              type="text"
              value={tenantName}
              onChange={(e) => setTenantId(e.target.value)}
              placeholder="Enter Tenant ID"
              className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-2">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter username"
              className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>
        </>
      )}

      <div>
        <label className="block text-gray-700 font-medium mb-2">Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
          className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      <button
        type="submit"
        className="w-full bg-black text-white font-semibold py-3 rounded-lg hover:bg-blue-600 transition duration-300"
      >
        Login
      </button>
    </form>
  );
};

export default LoginForm;
