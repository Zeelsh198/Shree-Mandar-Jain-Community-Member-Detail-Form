import React from 'react';

const subgroups = [ "Agol", "Akarani", "Bhodotaria", "Bokadia", "Choudhary", "Chouhan", "Chowatia", "Dharu", "Doshi", "Kankariya", "Kataria", "Kothari", "Mardia", "Mutha/Mutta", "Ranka", "Ray", "Rokadia", "Sankhelecha", "Shrishrimal", "Singhi", "Solanki", "Surana", "Tated", "Velani", "Sanghvi", "Mehta" ];

const CommunityInfo = ({ register, errors, onNext, onBack }) => (
  <>
    <h2 className="section-title">4. Community Info</h2>

    <div>
      <label className="form-label">14. Community Subgroup *</label>
      <select {...register('subgroup')} className="form-select">
        <option value="">-- Select --</option>
        {subgroups.map(g => <option key={g}>{g}</option>)}
      </select>
      {errors.subgroup && <p className="text-red-500 text-sm">{errors.subgroup.message}</p>}
    </div>

    <div>
      <label className="form-label">15. Native Place *</label>
      <input {...register('nativePlace')} className="form-input" />
      {errors.nativePlace && <p className="text-red-500 text-sm">{errors.nativePlace.message}</p>}
    </div>

    <div>
      <label className="form-label">16. Gotra *</label>
      <input {...register('gotra')} className="form-input" />
      {errors.gotra && <p className="text-red-500 text-sm">{errors.gotra.message}</p>}
    </div>

    <div className="form-nav">
      <button type="button" onClick={onBack} className="btn-secondary">Back</button>
      <button type="button" onClick={onNext} className="btn-primary">Next</button>
    </div>
  </>
);

export default CommunityInfo;
