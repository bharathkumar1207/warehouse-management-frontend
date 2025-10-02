import { useState } from "react";
import LoginFooter from "./components/login-footer";
import LoginForm from "./components/login-form";
import LoginHeader from "./components/login-header";

const Login = () => {
  const [loginType, setLoginType] = useState<"admin" | "user">("user");

  return (
    <div className="min-h-screen bg-gray-300 flex items-center justify-center">
      <div className="bg-white shadow-lg rounded-lg p-10 w-full max-w-md">
        {/* Header with buttons */}
        <LoginHeader loginType={loginType} setLoginType={setLoginType} />

        {/* Dynamic Form */}
        <LoginForm type={loginType} />

        {/* Footer with conditional links */}
        <LoginFooter type={loginType} />
      </div>
    </div>
  );
};

export default Login;
