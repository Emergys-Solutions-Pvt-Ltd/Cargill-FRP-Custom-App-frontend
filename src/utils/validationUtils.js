/** Basic email shape: "name@domain.tld". */
export const isValidEmail = (email = '') => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

/** Mobile number: ten digits, optionally after "+91" (with or without a space), e.g. "+91 8986578909". */
export const isValidMobileNumber = (mobileNumber = '') => /^(\+91 ?)?\d{10}$/.test(mobileNumber.trim());
