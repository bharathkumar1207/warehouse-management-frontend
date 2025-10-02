import React from "react";

interface LoginHeaderProps {
  loginType: "admin" | "user";
  setLoginType: React.Dispatch<React.SetStateAction<"admin" | "user">>;
}

const LoginHeader: React.FC<LoginHeaderProps> = ({ loginType, setLoginType }) => {
  return (
    <div className="text-center mb-6">
      <h1 className="text-3xl font-bold text-gray-800">Welcome Back</h1>
      <p className="text-gray-500 mt-2">Please login to your account</p>

      {/* Toggle Buttons */}
      <div className="mt-4 flex justify-center gap-4">
        <button
          onClick={() => setLoginType("admin")}
          className={`px-6 py-2 rounded-lg transition ${
            loginType === "admin" ? "bg-black text-white" : "bg-gray-200"
          }`}
        >
          Admin Login
        </button>
        <button
          onClick={() => setLoginType("user")}
          className={`px-6 py-2 rounded-lg transition ${
            loginType === "user" ? "bg-black text-white" : "bg-gray-200"
          }`}
        >
          User Login
        </button>
      </div>
    </div>
  );
};

export default LoginHeader;
