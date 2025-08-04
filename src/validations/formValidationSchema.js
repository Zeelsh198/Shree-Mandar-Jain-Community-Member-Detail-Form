import * as yup from 'yup';

// Helper to check age >= 18
const is18OrOlder = (dateString) => {
  const today = new Date();
  const birthDate = new Date(dateString);
  const age = today.getFullYear() - birthDate.getFullYear();
  const m = today.getMonth() - birthDate.getMonth();
  return age > 18 || (age === 18 && m >= 0);
};

// Custom validation for 18+
const validateDOB = yup
  .string()
  .required('Date of Birth is required')
  .test('age', 'You must be at least 18 years old', value => is18OrOlder(value));

// =================== SECTION 1 ===================
export const basicDetailsSchema = yup.object().shape({
  hotiNumber: yup
    .number()
    .typeError("Hoti Number must be a number")
    .min(0, "Hoti Number must be 0 or greater")
    .required("Hoti Number is required"),
      fullName: yup.string().required('Full name is required'),
  gender: yup.string().required('Gender is required'),
  dob: validateDOB,
  bloodGroup: yup.string().required('Blood group is required'),
});

// =================== SECTION 2 ===================
export const contactInfoSchema = yup.object().shape({
  mobile: yup
    .string()
    .required('Mobile number is required')
    .matches(/^[0-9]{10}$/, 'Mobile number must be 10 digits'),
    
  altMobile: yup
    .string()
    .nullable()
    .matches(/^$|^[0-9]{10}$/, 'Alternate number must be 10 digits'),

  email: yup
    .string()
    .nullable()
    .email('Enter a valid email address'),

  whatsappSame: yup
    .string()
    .required('Please select Yes or No'),

  whatsappNumber: yup
    .string()
    .when('whatsappSame', {
      is: 'No',
      then: (schema) =>
        schema
          .required('WhatsApp number is required')
          .matches(/^[0-9]{10}$/, 'WhatsApp number must be 10 digits'),
      otherwise: (schema) => schema.notRequired(),
    }),
});
// =================== SECTION 3 ===================
export const addressSchema = yup.object().shape({
  state: yup.string().required('State is required'),
  city: yup.string().required('City is required'),
  pincode: yup.string().required('Pincode is required'),
  address: yup.string().required('Complete address is required'),
});

// =================== SECTION 4 ===================
export const communityInfoSchema = yup.object().shape({
  subgroup: yup.string().required('Community Subgroup is required'),
  nativePlace: yup.string().required('Native place is required'),
  gotra: yup.string().required('Gotra is required'),
});

// =================== SECTION 5 ===================
export const professionalEducationSchema = yup.object().shape({
  occupation: yup.string().required("Occupation is required"),
  companyName: yup.string().required("Company/Business Name is required"),
  industry: yup.string().required("Industry is required"),
  education: yup.string().required("Highest Education Qualification is required"),
});

// =================== SECTION 6 ===================
export const emergencyInfoSchema = yup.object().shape({
  emergencyName: yup.string().required('Emergency Contact Name is required'),
  emergencyNumber: yup
    .string()
    .required('Emergency Contact Number is required')
    .matches(/^[0-9]{10}$/, 'Contact number must be 10 digits'),
  emergencyRelation: yup.string().required('Relation with Emergency Contact is required'),
});
