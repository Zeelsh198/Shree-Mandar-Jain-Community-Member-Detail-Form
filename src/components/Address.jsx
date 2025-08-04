import React from 'react';

const states = [ "Gujarat", "Rajasthan", "Maharashtra", "Tamil Nadu", "Karnataka", "Delhi", "Puducherry", "Madhya Pradesh", "Andhra Pradesh", "Telangana" ];
const cities = [ "Ahmedabad", "Abu", "Bengaluru", "Chennai", "Delhi", "Mumbai", "Pune", "Nashik", "Dhulia", "Navsari", "Surat", "Vadodara", "Jamnagar", "Sheoganj", "Sholapur", "Satara", "Secundarabad", "Hyderabad", "Vijaywada", "Vishakhapatanam", "Mandar", "New Delhi", "Kolkata", "Jalgaon", "Ujjain", "Indore", "Aurangabad", "Tirupati", "Reodar", "Malegaon", "Udaipur", "Pondicherry" ];

const Address = ({ register, errors, onNext, onBack }) => (
  <>
    <h2 className="section-title">3. Address</h2>

    <div>
      <label className="form-label">10. State *</label>
      <select {...register('state')} className="form-select">
        <option value="">-- Select --</option>
        {states.map(state => <option key={state}>{state}</option>)}
      </select>
      {errors.state && <p className="text-red-500 text-sm">{errors.state.message}</p>}
    </div>

    <div>
      <label className="form-label">11. City *</label>
      <select {...register('city')} className="form-select">
        <option value="">-- Select --</option>
        {cities.map(city => <option key={city}>{city}</option>)}
      </select>
      {errors.city && <p className="text-red-500 text-sm">{errors.city.message}</p>}
    </div>

    <div>
      <label className="form-label">12. Pincode *</label>
      <input type="text" {...register('pincode')} className="form-input" />
      {errors.pincode && <p className="text-red-500 text-sm">{errors.pincode.message}</p>}
    </div>

    <div>
      <label className="form-label">13. Complete Address *</label>
      <textarea {...register('address')} rows={3} className="form-textarea" />
      {errors.address && <p className="text-red-500 text-sm">{errors.address.message}</p>}
    </div>

    <div className="form-nav">
      <button type="button" onClick={onBack} className="btn-secondary">Back</button>
      <button type="button" onClick={onNext} className="btn-primary">Next</button>
    </div>
  </>
);

export default Address;
