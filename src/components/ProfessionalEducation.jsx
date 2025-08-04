import React from "react";

const occupations = [
  "Doctor",
  "Engineer",
  "Teacher",
  "Lawyer",
  "Professor",
  "Accountant",
  "Business Owner",
  "Entrepreneur",
  "Consultant",
  "IT Professional",
  "Government Employee",
  "Student",
  "Home Maker",
  "Retired",
  "Sales",
  "Marketing",
  "Other",
];

const industries = [
  "Healthcare",
  "Information Technology",
  "Finance",
  "Education",
  "Manufacturing",
  "Retail",
  "Government",
  "Consulting",
  "Other",
];

const educationLevels = [
  "SSC",
  "HSC",
  "Graduate",
  "Post Graduate",
  "Doctorate",
  "Other",
];

const ProfessionalEducation = ({ register, errors, onNext, onBack }) => {
  return (
    <>
      <h2 className="text-2xl font-semibold mb-8 text-gray-800 border-b pb-2">
      5.   Professional & Educational Info
      </h2>

      {/* Occupation */}
      <div>
        <label className="block font-medium text-gray-700 mb-2">
          Occupation <span className="text-red-500">*</span>
        </label>
        <select
          {...register("occupation")}
          className="w-full border border-gray-300 rounded-md px-4 py-2"
        >
          <option value="">-- Select Occupation --</option>
          {occupations.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
        {errors.occupation && (
          <p className="text-red-600 text-sm">{errors.occupation.message}</p>
        )}
      </div>

      {/* Company/Business Name */}
      <div>
        <label className="block font-medium text-gray-700 mb-2">
          Company/Business Name <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          {...register("companyName")}
          className="w-full border border-gray-300 rounded-md px-4 py-2"
        />
        {errors.companyName && (
          <p className="text-red-600 text-sm">{errors.companyName.message}</p>
        )}
      </div>

      {/* Industry */}
      <div>
        <label className="block font-medium text-gray-700 mb-2">
          Industry <span className="text-red-500">*</span>
        </label>
        <select
          {...register("industry")}
          className="w-full border border-gray-300 rounded-md px-4 py-2"
        >
          <option value="">-- Select Industry --</option>
          {industries.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
        {errors.industry && (
          <p className="text-red-600 text-sm">{errors.industry.message}</p>
        )}
      </div>

      {/* Highest Education Qualification */}
      <div>
        <label className="block font-medium text-gray-700 mb-2">
          Highest Education Qualification{" "}
          <span className="text-red-500">*</span>
        </label>
        <select
          {...register("education")}
          className="w-full border border-gray-300 rounded-md px-4 py-2"
        >
          <option value="">-- Select Education Level --</option>
          {educationLevels.map((level) => (
            <option key={level} value={level}>
              {level}
            </option>
          ))}
        </select>
        {errors.education && (
          <p className="text-red-600 text-sm">{errors.education.message}</p>
        )}
      </div>

      {/* Navigation */}
      <div className="form-nav">
        <button type="button" onClick={onBack} className="btn-secondary">
          Back
        </button>
        <button type="button" onClick={onNext} className="btn-primary">
          Next
        </button>
      </div>
    </>
  );
};

export default ProfessionalEducation;
