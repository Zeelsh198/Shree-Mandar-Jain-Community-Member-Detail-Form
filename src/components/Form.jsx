import React, { useState } from "react";

const states = [
  "Gujarat",
  "Rajasthan",
  "Maharashtra",
  "Tamil Nadu",
  "Karnataka",
  "Delhi",
  "Puducherry",
  "Madhya Pradesh",
  "Andhra Pradesh",
  "Telangana",
];

const cities = [
  "Ahmedabad",
  "Abu",
  "Bengaluru",
  "Chennai",
  "Delhi",
  "Mumbai",
  "Pune",
  "Nashik",
  "Dhulia",
  "Navsari",
  "Surat",
  "Vadodara",
  "Jamnagar",
  "Sheoganj",
  "Sholapur",
  "Satara",
  "Secundarabad",
  "Hyderabad",
  "Vijaywada",
  "Vishakhapatanam",
  "Mandar",
  "New Delhi",
  "Kolkata",
  "Jalgaon",
  "Ujjain",
  "Indore",
  "Aurangabad",
  "Tirupati",
  "Reodar",
  "Malegaon",
  "Udaipur",
  "Pondicherry",
];

const subgroups = [
  "Agol",
  "Akarani",
  "Bhodotaria",
  "Bokadia",
  "Choudhary",
  "Chouhan",
  "Chowatia",
  "Dharu",
  "Doshi",
  "Kankariya",
  "Kataria",
  "Kothari",
  "Mardia",
  "Mutha/Mutta",
  "Ranka",
  "Ray",
  "Rokadia",
  "Sankhelecha",
  "Shrishrimal",
  "Singhi",
  "Solanki",
  "Surana",
  "Tated",
  "Velani",
  "Sanghvi",
  "Mehta",
];

const occupations = ["Business", "Service", "Student", "Retired", "Other"];

const industries = [
  "IT",
  "Finance",
  "Trading",
  "Retail",
  "Manufacturing",
  "Education",
];
const educationLevels = [
  "SSC",
  "HSC",
  "Graduate",
  "Post Graduate",
  "Doctorate",
  "Other",
];
const emergencyRelations = [
  "Father",
  "Mother",
  "Spouse",
  "Brother",
  "Sister",
  "Friend",
];

const Form = () => {
  const [section, setSection] = useState(1);

  const handleNext = () => setSection((prev) => prev + 1);
  const handleBack = () => setSection((prev) => prev - 1);

  const handleSubmit = () => {
    alert("Form submitted!");
  };

  return (
    <div className="w-full p-6 md:px-10 bg-white">
      {/* Top Notice */}
      <p className="text-md text-gray-600 mb-6 leading-relaxed">
        When you submit this form, it will not automatically collect your
        details like name and email address unless you provide it yourself.
        <br />
        <span className="text-red-500 font-semibold">*</span> Required
      </p>

      {/* ----------------- SECTION 1 ----------------- */}
      {section === 1 && (
        <>
          <h2 className="text-2xl font-semibold mb-8 text-gray-800 border-b pb-2">
            1. Basic Details
          </h2>

          <form className="space-y-6">
            {/* 1. Hoti Number */}
            <div>
              <label className="block font-medium text-gray-700 mb-2">
                1. Select your Hoti Number{" "}
                <span className="text-red-500">*</span>
              </label>
              <select className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-300">
                <option value="">-- Select --</option>
                <option value="Option 1">Option 1</option>
                <option value="Option 2">Option 2</option>
              </select>
            </div>

            {/* 2. Full Name */}
            <div>
              <label className="block font-medium text-gray-700 mb-2">
                2. Full Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="Enter your full name"
                className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-300"
              />
            </div>

            {/* 3. Gender */}
            <div>
              <label className="block font-medium text-gray-700 mb-2">
                3. Gender <span className="text-red-500">*</span>
              </label>
              <div className="flex flex-wrap gap-6">
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="gender"
                    className="accent-blue-600"
                  />
                  Male
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="gender"
                    className="accent-blue-600"
                  />
                  Female
                </label>
              </div>
            </div>

            {/* 4. Date of Birth */}
            <div>
              <label className="block font-medium text-gray-700 mb-2">
                4. Date of Birth <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-300"
              />
            </div>

            {/* 5. Blood Group */}
            <div>
              <label className="block font-medium text-gray-700 mb-2">
                5. Blood Group <span className="text-red-500">*</span>
              </label>
              <select className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-300">
                <option value="">-- Select --</option>
                <option>A+</option>
                <option>A−</option>
                <option>B+</option>
                <option>B−</option>
                <option>AB+</option>
                <option>AB−</option>
                <option>O+</option>
                <option>O−</option>
              </select>
            </div>

            {/* Next */}
            <div className="flex justify-center  pt-4">
              <button
                type="button"
                onClick={handleNext}
                className="bg-blue-600 text-white px-8 py-2 rounded-md hover:bg-blue-700 transition"
              >
                Next
              </button>
            </div>
          </form>
        </>
      )}

      {/* ----------------- SECTION 2 ----------------- */}
      {section === 2 && (
        <>
          <h2 className="text-2xl font-semibold mb-8 text-gray-800 border-b pb-2">
            2. Contact Information
          </h2>

          <form className="space-y-6">
            {/* 6. Mobile Number */}
            <div>
              <label className="block font-medium text-gray-700 mb-2">
                6. Mobile Number <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                placeholder="Enter your mobile number"
                className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-300"
              />
            </div>

            {/* 7. Alternate Mobile Number */}
            <div>
              <label className="block font-medium text-gray-700 mb-2">
                7. Alternate Mobile Number
              </label>
              <input
                type="tel"
                placeholder="Enter alternate mobile number"
                className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-300"
              />
            </div>

            {/* 8. Email Address */}
            <div>
              <label className="block font-medium text-gray-700 mb-2">
                8. Email Address
              </label>
              <input
                type="email"
                placeholder="Enter your email address"
                className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-300"
              />
            </div>

            {/* 9. WhatsApp same as mobile? */}
            <div>
              <label className="block font-medium text-gray-700 mb-2">
                9. WhatsApp number same as Mobile?{" "}
                <span className="text-red-500">*</span>
              </label>
              <div className="flex gap-6">
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="whatsappSame"
                    className="accent-blue-600"
                  />
                  Yes
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="whatsappSame"
                    className="accent-blue-600"
                  />
                  No
                </label>
              </div>
            </div>

            {/* Back & Next */}
            <div className="flex justify-center gap-5 pt-4">
              <button
                type="button"
                onClick={handleBack}
                className="bg-gray-300 text-gray-800 px-6 py-2 rounded-md hover:bg-gray-400 transition"
              >
                Back
              </button>

              <button
                type="button"
                onClick={handleNext}
                className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition"
              >
                Next
              </button>
            </div>
          </form>
        </>
      )}

      {/* ----------------- SECTION 3 ----------------- */}
      {section === 3 && (
        <>
          <h2 className="text-2xl font-semibold mb-8 text-gray-800 border-b pb-2">
            3. Address
          </h2>

          <form className="space-y-6">
            {/* 10. State */}
            <div>
              <label className="block font-medium text-gray-700 mb-2">
                10. State <span className="text-red-500">*</span>
              </label>
              <select className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-300">
                <option value="">-- Select State --</option>
                {states.map((state) => (
                  <option key={state} value={state}>
                    {state}
                  </option>
                ))}
              </select>
            </div>

            {/* 11. City */}
            <div>
              <label className="block font-medium text-gray-700 mb-2">
                11. City <span className="text-red-500">*</span>
              </label>
              <select className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-300">
                <option value="">-- Select City --</option>
                {cities.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>

            {/* 12. Pincode */}
            <div>
              <label className="block font-medium text-gray-700 mb-2">
                12. Pincode <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="Enter your area's pincode"
                className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-300"
              />
            </div>

            {/* 13. Complete Address */}
            <div>
              <label className="block font-medium text-gray-700 mb-2">
                13. Complete Address <span className="text-red-500">*</span>
              </label>
              <textarea
                rows={3}
                placeholder="House number, street, area, etc."
                className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-300"
              ></textarea>
            </div>

            {/* Back & Next */}
            <div className="flex justify-center gap-5 pt-4">
              <button
                type="button"
                onClick={handleBack}
                className="bg-gray-300 text-gray-800 px-6 py-2 rounded-md hover:bg-gray-400 transition"
              >
                Back
              </button>

              <button
                type="button"
                onClick={handleNext}
                className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition"
              >
                Next
              </button>
            </div>
          </form>
        </>
      )}

      {/* SECTION 4 – Community Info */}
      {section === 4 && (
        <>
          <h2 className="text-2xl font-semibold mb-8 text-gray-800 border-b pb-2">
            4. Community Info
          </h2>
          <form className="space-y-6">
            {/* 14. Community Subgroup */}
            <div>
              <label className="block font-medium text-gray-700 mb-2">
                14. Community Subgroup <span className="text-red-500">*</span>
              </label>
              <select
                required
                className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-300"
              >
                <option value="">-- Select Subgroup --</option>
                {subgroups.map((group) => (
                  <option key={group} value={group}>
                    {group}
                  </option>
                ))}
              </select>
            </div>

            {/* 15. Native Place */}
            <div>
              <label className="block font-medium text-gray-700 mb-2">
                15. Enter Your Native Place{" "}
                <span className="text-red-500">*</span>
              </label>
              <input
                required
                type="text"
                placeholder="Enter your native place"
                className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-300"
              />
            </div>

            {/* 16. Gotra */}
            <div>
              <label className="block font-medium text-gray-700 mb-2">
                16. Gotra <span className="text-red-500">*</span>
              </label>
              <input
                required
                type="text"
                placeholder="Enter your Gotra"
                className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-300"
              />
            </div>

            {/* Back & Next */}
            <div className="flex justify-center gap-5 pt-4">
              <button
                onClick={handleBack}
                className="bg-gray-300 text-gray-800 px-6 py-2 rounded-md hover:bg-gray-400 transition"
              >
                Back
              </button>
              <button
                onClick={handleNext}
                className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition"
              >
                Next
              </button>
            </div>
          </form>
        </>
      )}

      {/* SECTION 5 - Professional & Educational Info */}
      {section === 5 && (
        <>
          <h2 className="text-2xl font-semibold mb-8 text-gray-800 border-b pb-2">
            5. Professional & Educational Info
          </h2>
          <form className="space-y-6">
            {/* 17. Occupation */}
            <div>
              <label className="block font-medium text-gray-700 mb-2">
                17. Occupation <span className="text-red-500">*</span>
              </label>
              <select
                required
                className="w-full border border-gray-300 rounded-md px-4 py-2"
              >
                <option value="">-- Select Occupation --</option>
                {occupations.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </div>

            {/* 18. Company/Business Name */}
            <div>
              <label className="block font-medium text-gray-700 mb-2">
                18. Company/Business Name{" "}
                <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                className="w-full border border-gray-300 rounded-md px-4 py-2"
              />
            </div>

            {/* 19. Industry */}
            <div>
              <label className="block font-medium text-gray-700 mb-2">
                19. Industry <span className="text-red-500">*</span>
              </label>
              <select
                required
                className="w-full border border-gray-300 rounded-md px-4 py-2"
              >
                <option value="">-- Select Industry --</option>
                {industries.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </div>

            {/* 20. Highest Education Qualification */}
            <div>
              <label className="block font-medium text-gray-700 mb-2">
                20. Highest Education Qualification{" "}
                <span className="text-red-500">*</span>
              </label>
              <select
    
                className="w-full border border-gray-300 rounded-md px-4 py-2"
              >
                <option value="">-- Select Qualification --</option>
                {educationLevels.map((level) => (
                  <option key={level} value={level}>
                    {level}
                  </option>
                ))}
              </select>
              <p className="text-red-500 text-sm">
          
              </p>
            </div>

            <div className="flex justify-center gap-5 pt-4">
              <button
                onClick={handleBack}
                className="bg-gray-300 px-6 py-2 rounded-md"
              >
                Back
              </button>
              <button
                onClick={handleNext}
                className="bg-blue-600 text-white px-6 py-2 rounded-md"
              >
                Next
              </button>
            </div>
          </form>
        </>
      )}

      {/* SECTION 6 - Emergency Contact & Additional Info */}
      {section === 6 && (
        <>
          <h2 className="text-2xl font-semibold mb-8 text-gray-800 border-b pb-2">
            6. Emergency Contact & Additional Info
          </h2>
          <form className="space-y-6">
            {/* 21. Emergency Contact Name */}
            <div>
              <label className="block font-medium text-gray-700 mb-2">
                21. Emergency Contact Name{" "}
                <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                className="w-full border border-gray-300 rounded-md px-4 py-2"
              />
            </div>

            {/* 22. Emergency Contact Number */}
            <div>
              <label className="block font-medium text-gray-700 mb-2">
                22. Emergency Contact Number{" "}
                <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                required
                className="w-full border border-gray-300 rounded-md px-4 py-2"
              />
            </div>

            {/* 23. Relation with Emergency Contact */}
            <div>
              <label className="block font-medium text-gray-700 mb-2">
                23. Relation with Emergency Contact{" "}
                <span className="text-red-500">*</span>
              </label>
              <select
                required
                className="w-full border border-gray-300 rounded-md px-4 py-2"
              >
                <option value="">-- Select Relation --</option>
                {emergencyRelations.map((rel) => (
                  <option key={rel}>{rel}</option>
                ))}
              </select>
            </div>

            {/* Submit */}
            <div className="flex justify-center gap-5 pt-4">
              <button
                onClick={handleBack}
                className="bg-gray-300 px-6 py-2 rounded-md"
              >
                Back
              </button>
              <button
                onClick={handleSubmit}
                className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 transition"
              >
                Submit
              </button>
            </div>
          </form>
        </>
      )}

      {/* Bottom Note */}
      <p className="text-xs text-gray-500 mt-10 border-t pt-4">
        Never give out your password.{" "}
        <a href="#" className="underline cursor-pointer hover:text-blue-600">
          Report abuse
        </a>
      </p>
    </div>
  );
};

export default Form;
