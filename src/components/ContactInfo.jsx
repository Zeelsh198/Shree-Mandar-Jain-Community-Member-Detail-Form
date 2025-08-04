import React, { useState, useEffect } from 'react';

const ContactInfo = ({ register, errors, onNext, onBack, watch, setValue, trigger }) => {
  const whatsappSame = watch("whatsappSame");

  useEffect(() => {
    // Clear WhatsApp number if user selects "Yes"
    if (whatsappSame === "Yes") {
      setValue("whatsappNumber", "");
    }
  }, [whatsappSame, setValue]);

  const handleNext = async () => {
    const fieldsToValidate = ["mobile", "whatsappSame"];

    if (whatsappSame === "No") {
      fieldsToValidate.push("whatsappNumber");
    }

    const isValid = await trigger(fieldsToValidate);
    if (isValid) {
      onNext();
    }
  };

  return (
    <>
      <h2 className="text-2xl font-semibold mb-8 text-gray-800 border-b pb-2">
       2. Contact Information
      </h2>

      {/* Mobile Number */}
      <div>
        <label className="form-label">6. Mobile Number *</label>
        <input
          type="tel"
          {...register('mobile')}
          placeholder='+91'
          className="form-input w-full border border-gray-300 rounded-md px-4 py-2"
        />
        {errors.mobile && (
          <p className="text-red-500 text-sm">{errors.mobile.message}</p>
        )}
      </div>

      {/* Alternate Mobile Number */}
      <div>
        <label className="form-label">7. Alternate Mobile Number</label>
        <input
          type="tel"
          {...register('alternateMobile')}
           placeholder='+91'
          className="form-input w-full border border-gray-300 rounded-md px-4 py-2"
        />
      </div>

      {/* Email Address */}
      <div>
        <label className="form-label">8. Email Address</label>
        <input
          type="text"
          {...register('email')}
          className="form-input w-full border border-gray-300 rounded-md px-4 py-2"
        />
        {errors.email && (
          <p className="text-red-500 text-sm">{errors.email.message}</p>
        )}
      </div>

      {/* WhatsApp Same As Mobile */}
      <div>
        <label className="form-label">9. WhatsApp same as Mobile? *</label>
        <div className="flex gap-4 mt-2">
          {["Yes", "No"].map((val) => (
            <label key={val} className="flex items-center gap-2">
              <input
                type="radio"
                value={val}
                {...register('whatsappSame')}
                className="accent-blue-600"
              />
              {val}
            </label>
          ))}
        </div>
        {errors.whatsappSame && (
          <p className="text-red-500 text-sm">{errors.whatsappSame.message}</p>
        )}
      </div>

      {/* WhatsApp Number (conditionally shown) */}
      {whatsappSame === "No" && (
        <div>
          <label className="form-label">Enter WhatsApp Number *</label>
          <input
            type="tel"
            {...register('whatsappNumber')}
             placeholder='+91'
            className="form-input w-full border border-gray-300 rounded-md px-4 py-2"
          />
          {errors.whatsappNumber && (
            <p className="text-red-500 text-sm">{errors.whatsappNumber.message}</p>
          )}
        </div>
      )}

      {/* Navigation Buttons */}
      <div className="flex justify-center gap-5 pt-6">
        <button
          type="button"
          onClick={onBack}
          className="bg-gray-300 px-6 py-2 rounded-md"
        >
          Back
        </button>
        <button
          type="button"
          onClick={handleNext}
          className="bg-blue-600 text-white px-6 py-2 rounded-md"
        >
          Next
        </button>
      </div>
    </>
  );
};

export default ContactInfo;
