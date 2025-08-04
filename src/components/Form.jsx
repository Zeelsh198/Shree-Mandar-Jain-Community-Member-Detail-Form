// Full Form Component with Sections Split into Smaller Components
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import {
  basicDetailsSchema,
  contactInfoSchema,
  addressSchema,
  communityInfoSchema,
  professionalEducationSchema,
  emergencyInfoSchema,
} from "../validations/formValidationSchema";

import BasicDetails from "./BasicDetails";
import ContactInfo from "./ContactInfo";
import Address from "./Address";
import CommunityInfo from "./CommunityInfo";
import ProfessionalEducation from "./ProfessionalEducation";
import EmergencyInfo from "./EmergencyInfo";

const Form = () => {
  const [section, setSection] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const schemas = [
    basicDetailsSchema,
    contactInfoSchema,
    addressSchema,
    communityInfoSchema,
    professionalEducationSchema,
    emergencyInfoSchema,
  ];

  const {
    register,
    handleSubmit,
    trigger,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schemas[section - 1]),
    mode: "onTouched",
  });


  const [hotiSuggestions, setHotiSuggestions] = useState([]);
const [hotiInputValue, setHotiInputValue] = useState("");

// Simulate API call for hoti number suggestions
const fetchHotiSuggestions = async (input) => {
  if (!input || input.length < 2) {
    setHotiSuggestions([]);
    return;
  }

  try {
    const res = await fetch(`https://your-api.com/hoti-suggestions?q=${input}`);
    const data = await res.json();
    setHotiSuggestions(data); // Expected: [1001, 1002, 1003...]
  } catch (err) {
    console.error("Failed to fetch suggestions:", err);
    setHotiSuggestions([]);
  }
};

const handleHotiInputChange = (value) => {
  setHotiInputValue(value);
  fetchHotiSuggestions(value);
};

const handleHotiSelect = (selectedValue) => {
  setValue("hotiNumber", selectedValue);
  setHotiInputValue(selectedValue);
  setHotiSuggestions([]);
};

  const handleNext = async () => {
    const valid = await trigger();
    if (valid) {
      setSection((prev) => prev + 1);
    } else {
      console.log("Validation Errors:", errors);
    }
  };

  const handleBack = () => setSection((prev) => prev - 1);

  const onSubmit = (data) => {
    console.log("Form Data:", data);
    alert("Form submitted successfully!");
    setIsSubmitted(true);
  };

  const handleReset = () => {
    reset(); // Clear all form data
    setSection(1); // Go back to first section
    setIsSubmitted(false); // Show form again
  };

  return (
    <div className="w-full p-6 md:px-10 bg-white">
      {!isSubmitted ? (
        <>
          <p className="text-md text-gray-600 mb-6 leading-relaxed">
            When you submit this form, it will not automatically collect your
            details like name and email address unless you provide it yourself.
            <br />
            <span className="text-red-500 font-semibold">*</span> Required
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {section === 1 && (
<BasicDetails
  register={register}
  errors={errors}
  onNext={handleNext}
  hotiValue={hotiInputValue}
  hotiSuggestions={hotiSuggestions}
  onHotiInputChange={handleHotiInputChange}
  onHotiSelect={handleHotiSelect}
/>

            )}
            {section === 2 && (
              <ContactInfo
                register={register}
                errors={errors}
                watch={watch}
                setValue={setValue}
                trigger={trigger}
                onNext={handleNext}
                onBack={handleBack}
              />
            )}
            {section === 3 && (
              <Address
                register={register}
                errors={errors}
                onNext={handleNext}
                onBack={handleBack}
              />
            )}
            {section === 4 && (
              <CommunityInfo
                register={register}
                errors={errors}
                onNext={handleNext}
                onBack={handleBack}
              />
            )}
            {section === 5 && (
              <ProfessionalEducation
                register={register}
                errors={errors}
                onNext={handleNext}
                onBack={handleBack}
              />
            )}
            {section === 6 && (
              <EmergencyInfo
                register={register}
                errors={errors}
                onBack={handleBack}
              />
            )}
          </form>

          <p className="text-xs text-gray-500 mt-10 border-t pt-4">
            Never give out your password or personal information to anyone. This
            form is for demonstration purposes only and does not collect any
            sensitive data.
          </p>
        </>
      ) : (
        <div className="text-center py-20">
          <h2 className="text-6xl font-bold text-green-600 mb-4">Thank you!</h2>
          <p className="text-gray-700 text-lg mb-6">
            Your form has been successfully submitted.
          </p>
          <button
            onClick={handleReset}
            className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-800 transition"
          >
            Submit another response
          </button>
        </div>
      )}
    </div>
  );
};

export default Form;
