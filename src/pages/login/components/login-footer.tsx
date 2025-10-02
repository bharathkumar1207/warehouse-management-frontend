import React from "react";

interface LoginFooterProps {
  type: "admin" | "user";
}

const LoginFooter: React.FC<LoginFooterProps> = ({ type }) => {
  return (
    <div className="mt-6 text-center text-gray-500">
      <p>
        Forgot your password?{" "}
        <a href="#" className="text-blue-500 hover:underline">
          Reset here
        </a>
      </p>
      {type === "user" && (
        <p className="mt-2">
          Don’t have an account?{" "}
          <a href="#" className="text-blue-500 hover:underline">
            Sign Up
          </a>
        </p>
      )}
    </div>
  );
};

export default LoginFooter;
