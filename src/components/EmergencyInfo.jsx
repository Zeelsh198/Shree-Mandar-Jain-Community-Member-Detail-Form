import React from 'react';

const emergencyRelations = ["Father", "Mother", "Spouse", "Brother", "Sister", "Friend"];

const EmergencyInfo = ({ register, errors, onBack }) => (
  <>
    <h2 className="section-title">6. Emergency Contact & Additional Info</h2>

    <div>
      <label className="form-label">21. Emergency Contact Name *</label>
      <input {...register('emergencyName')} className="form-input" />
      {errors.emergencyName && <p className="text-red-500 text-sm">{errors.emergencyName.message}</p>}
    </div>

    <div>
      <label className="form-label">22. Emergency Contact Number *</label>
      <input {...register('emergencyNumber')} className="form-input"  placeholder='+91' />
      {errors.emergencyNumber && <p className="text-red-500 text-sm">{errors.emergencyNumber.message}</p>}
    </div>

    <div>
      <label className="form-label">23. Relation with Emergency Contact *</label>
      <select {...register('emergencyRelation')} className="form-select">
        <option value="">-- Select --</option>
        {emergencyRelations.map(r => <option key={r}>{r}</option>)}
      </select>
      {errors.emergencyRelation && <p className="text-red-500 text-sm">{errors.emergencyRelation.message}</p>}
    </div>

    <div className="form-nav">
      <button type="button" onClick={onBack} className="btn-secondary">Back</button>
      <button type="submit" className="btn-green">Submit</button>
    </div>
  </>
);

export default EmergencyInfo;
