

import React, { useState } from "react";
import {  useNavigate } from "react-router-dom";

function Login() {
  let navigate =useNavigate()
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter your email and password.");
      return;
    }

    console.log({
      email,
      password,
      rememberMe,
    });

    alert("Login form submitted!");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4 py-8">

      <div className="w-full max-w-md bg-white rounded-lg shadow-md  p-8">

        
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-blue-800">
            AcademyFlow
          </h1>

          <p className="text-gray-500 mt-2">
            Academy Management System
          </p>
        </div>

        
        <div className="mb-6">
          <h2 className="text-2xl font-semibold text-gray-800">
            Welcome Back
          </h2>

          <p className="text-gray-500 text-sm mt-2">
            Please login to your account
          </p>
        </div>

        
        <form onSubmit={handleLogin}>

          
          <div className="mb-5">
            <label className="block text-gray-700 text-sm font-medium mb-2">
              Email Address
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-4 py-3 outline-none focus:border-blue-600"
            />
          </div>

      
          <div className="mb-5">
            <label className="block text-gray-700 text-sm font-medium mb-2">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-4 py-3 outline-none focus:border-blue-600"
            />
          </div>

          
          <div className="flex items-center justify-between mb-6">

            <label className="flex items-center gap-2 text-sm text-gray-600">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="accent-blue-700"
              />

              Remember me
            </label>

            <a
              href="#"
              className="text-sm text-blue-700 hover:underline"
            >
              Forgot Password?
            </a>

          </div>

        
          <button
            type="submit"
            className="w-full bg-blue-700 text-white py-3 rounded-md font-medium hover:bg-blue-800 transition"
          >
            Login to Account
          </button>

        </form>

        
        <div className="text-center mt-6">
          <p className="text-sm text-gray-600">
            Don't have an account?{" "}
            
            <button className="text-blue-700 font-medium hover:underline"
             onClick={()=>
              navigate("/Register")
            }
            >
             
              Register Now

              </button>
              
            
          </p>
        </div>

        
        <div className="border-t border-gray-200 mt-7 pt-5 text-center">
          <p className="text-xs text-gray-400">
            © 2026 AcademyFlow. All rights reserved.
          </p>
        </div>

      </div>
    </div>
  );
}

export default Login;