import React from 'react';

const BasicDetails = ({ register, errors, onNext }) => (
  <>
    <h2 className="text-2xl font-semibold mb-8 text-gray-800 border-b pb-2">1. Basic Details</h2>

    <div>
      <label className="block font-medium mb-2">1. Enter your Hoti Number <span className="text-red-500">*</span></label>
      <input type="number" {...register('hotiNumber')}  className="form-input" placeholder="Enter your hoti number"/>
      {errors.hotiNumber && <p className="text-red-500 text-sm">{errors.hotiNumber.message}</p>}
    </div>

    <div>
      <label className="block font-medium mb-2">2. Full Name <span className="text-red-500">*</span></label>
      <input type="text" {...register('fullName')} className="form-input" placeholder="Enter your full name" />
      {errors.fullName && <p className="text-red-500 text-sm">{errors.fullName.message}</p>}
    </div>

    <div>
      <label className="block font-medium mb-2">3. Gender <span className="text-red-500">*</span></label>
      <div className="flex gap-4">
        {["Male", "Female"].map(g => (
          <label key={g} className="flex items-center gap-2">
            <input type="radio" value={g} {...register('gender')} className="accent-blue-600" /> {g}
          </label>
        ))}
      </div>
      {errors.gender && <p className="text-red-500 text-sm">{errors.gender.message}</p>}
    </div>

    <div>
      <label className="block font-medium mb-2">4. Date of Birth <span className="text-red-500">*</span></label>
      <input type="date" {...register('dob')} className="form-input" />
      {errors.dob && <p className="text-red-500 text-sm">{errors.dob.message}</p>}
    </div>

    <div>
      <label className="block font-medium mb-2">5. Blood Group <span className="text-red-500">*</span></label>
      <select {...register('bloodGroup')} className="form-select">
        <option value="">-- Select --</option>
        {["A+", "A−", "B+", "B−", "AB+", "AB−", "O+", "O−"].map(bg => (
          <option key={bg}>{bg}</option>
        ))}
      </select>
      {errors.bloodGroup && <p className="text-red-500 text-sm">{errors.bloodGroup.message}</p>}
    </div>

    <div className="flex justify-center pt-4">
      <button type="button" onClick={onNext} className="btn-primary">Next</button>
    </div>
  </>
);

export default BasicDetails;
