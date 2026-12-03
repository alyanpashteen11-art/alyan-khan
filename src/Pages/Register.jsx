import React, { useState } from "react";

function Registration() {
  const [formData, setFormData] = useState({
    studentName: "",
    fatherName: "",
    email: "",
    phone: "",
    gender: "",
    department: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    console.log("Registration Data:", formData);

    alert("Registration form submitted successfully!");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4 py-8">

      <div className="w-full max-w-2xl bg-white rounded-lg shadow-md p-8">

        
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
            Create Your Account
          </h2>

          <p className="text-gray-500 text-sm mt-2">
            Fill in your details to register
          </p>
        </div>

        <form onSubmit={handleSubmit}>

          
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-medium mb-2">
              Student Name
            </label>

            <input
              type="text"
              name="studentName"
              value={formData.studentName}
              onChange={handleChange}
              placeholder="Enter student name"
              required
              className="w-full border border-gray-300 rounded-md px-4 py-3 outline-none focus:border-blue-600"
            />
          </div>

          
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-medium mb-2">
              Father's Name
            </label>

            <input
              type="text"
              name="fatherName"
              value={formData.fatherName}
              onChange={handleChange}
              placeholder="Enter father's name"
              required
              className="w-full border border-gray-300 rounded-md px-4 py-3 outline-none focus:border-blue-600"
            />
          </div>

          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-medium mb-2">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter email"
                required
                className="w-full border border-gray-300 rounded-md px-4 py-3 outline-none focus:border-blue-600"
              />
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-medium mb-2">
                Phone Number
              </label>

              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter phone number"
                required
                className="w-full border border-gray-300 rounded-md px-4 py-3 outline-none focus:border-blue-600"
              />
            </div>

          </div>

      
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-medium mb-2">
              Gender
            </label>

            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-md px-4 py-3 bg-white outline-none focus:border-blue-600"
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>

          
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-medium mb-2">
              Select Department
            </label>

            <select
              name="department"
              value={formData.department}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-md px-4 py-3 bg-white outline-none focus:border-blue-600"
            >
              <option value="">Choose Department</option>
              <option value="Web Development">Web Development</option>
              <option value="Backend Development">Backend Development</option>
              <option value="Video Editing">Video Editing</option>
              <option value="Graphic Designing">Graphic Designing</option>
              <option value="MS Office">MS Office</option>
            </select>
          </div>

          
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-medium mb-2">
              Password
            </label>

            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Create password"
              required
              className="w-full border border-gray-300 rounded-md px-4 py-3 outline-none focus:border-blue-600"
            />
          </div>

          
          <div className="mb-6">
            <label className="block text-gray-700 text-sm font-medium mb-2">
              Confirm Password
            </label>

            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm password"
              required
              className="w-full border border-gray-300 rounded-md px-4 py-3 outline-none focus:border-blue-600"
            />
          </div>

          
          <button
            type="submit"
            className="w-full bg-blue-700 text-white py-3 rounded-md font-medium hover:bg-blue-800 transition"
          >
            Create Account
          </button>

        </form>

      
        <div className="text-center mt-6">
          <p className="text-sm text-gray-600">
            Already have an account?{" "}
            <a
              href="/"
              className="text-blue-700 font-medium hover:underline"
            >
              Login Now
            </a>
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

export default Registration;