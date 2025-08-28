import React, { useState } from "react";

const AdmissionForm = ({ className }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    degree: "",
    program: "",
    dependent: "",
  });

  const [programs, setPrograms] = useState([]);

  const degreeOptions = {
    UG: ["BCA", "BBA", "B.Tech"],
    PG: ["MCA", "MBA", "M.Tech"],
    Diploma: ["Web Development", "Graphic Design", "Digital Marketing"],
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (name === "degree") {
      setPrograms(degreeOptions[value] || []);
      setFormData((prev) => ({ ...prev, program: "" }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted", formData);
  };

  return (
    <div className={`flex items-center justify-center me-8 ${className}`}>
      <div className="w-full rounded-2xl bg-white p-8 shadow-lg">
        <h2 className=" text-center text-2xl font-bold text-neutral-800 pb-5">
          Admission Form - IIMT
        </h2>

        <form onSubmit={handleSubmit} className="space-y-1 ">
          {/* Name */}
          <div>
            <label className="mb-2 block text-sm font-medium text-neutral-700">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              className="w-full rounded-lg border border-neutral-300 px-4 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200"
              required
            />
          </div>

          {/* Email */}
          <div>
            <label className="mb-2 block text-sm font-medium text-neutral-700">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="w-full rounded-lg border border-neutral-300 px-4 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200"
              required
            />
          </div>

          {/* Phone */}
          <div>
            <label className="mb-2 block text-sm font-medium text-neutral-700">
              Phone
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter your phone number"
              className="w-full rounded-lg border border-neutral-300 px-4 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200"
              required
            />
          </div>

          {/* Degree */}
          <div>
            <label className="mb-2 block text-sm font-medium text-neutral-700">
              Degree
            </label>
            <select
              name="degree"
              value={formData.degree}
              onChange={handleChange}
              className="w-full rounded-lg border border-neutral-300 bg-white px-4 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200"
              required
            >
              <option value="">Select Degree</option>
              {Object.keys(degreeOptions).map((deg) => (
                <option key={deg} value={deg}>
                  {deg}
                </option>
              ))}
            </select>
          </div>

          {/* Program */}
          <div>
            <label className="mb-2 block text-sm font-medium text-neutral-700">
              Program
            </label>
            <select
              name="program"
              value={formData.program}
              onChange={handleChange}
              className="w-full rounded-lg border border-neutral-300 bg-white px-4 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200"
              required
            >
              <option value="">Select Program</option>
              {programs.map((prog) => (
                <option key={prog} value={prog}>
                  {prog}
                </option>
              ))}
            </select>
          </div>

          {/* Submit */}
          <div className="pt-4">
            <button
              type="submit"
              className="w-full rounded-lg bg-blue-950 px-5 py-2 font-medium text-white transition hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-300"
            >
              Submit Application
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdmissionForm;
