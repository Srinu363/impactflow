export const validators = {
  // Email validation
  email: (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email) ? null : "Invalid email";
  },

  // Strong password validation
  password: (password) => {
    if (!password) return "Password required";
    if (password.length < 8) return "Min 8 chars";
    if (!/[a-z]/.test(password)) return "Need lowercase";
    if (!/[A-Z]/.test(password)) return "Need uppercase";
    if (!/[0-9]/.test(password)) return "Need number";
    return null;
  },

  // Required field
  required: (value) => (!value ? "Required" : null),

  // Phone number validation
  phone: (phone) => {
    const regex = /^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,4}[-\s.]?[0-9]{1,9}$/;
    return regex.test(phone) ? null : "Invalid phone";
  },

  // URL validation
  url: (url) => {
    try {
      new URL(url);
      return null;
    } catch {
      return "Invalid URL";
    }
  },

  // Minimum length
  minLength: (value, length) =>
    value?.length < length ? `Min ${length} chars` : null,

  // Maximum length
  maxLength: (value, length) =>
    value?.length > length ? `Max ${length} chars` : null,

  // Custom regex match
  match: (value, pattern, message = "Invalid format") =>
    pattern.test(value) ? null : message,
};
