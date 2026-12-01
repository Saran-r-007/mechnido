export function normalisePhone(value = "") {
  return value.replace(/[^\d+]/g, "");
}

export function isValidMobile(value = "") {
  const cleaned = normalisePhone(value);
  const digits = cleaned.replace(/\D/g, "");
  if (digits.length === 10) return /^[6-9]\d{9}$/.test(digits);
  if (digits.length === 11 && digits.startsWith("0")) return /^0[6-9]\d{9}$/.test(digits);
  if (digits.length === 12 && digits.startsWith("91")) return /^91[6-9]\d{9}$/.test(digits);
  return false;
}

export function validateEnquiry(values, { requireProduct = false } = {}) {
  const errors = {};
  if (!values.name || values.name.trim().length < 2) {
    errors.name = "Please enter your name.";
  }
  if (!values.phone || !values.phone.trim()) {
    errors.phone = "Please enter your contact number.";
  } else if (!isValidMobile(values.phone)) {
    errors.phone = "Enter a valid Indian mobile number, e.g. 98765 43210.";
  }
  if (requireProduct && !values.product) {
    errors.product = "Please select a product or enquiry type.";
  }
  if (!values.description || values.description.trim().length < 10) {
    errors.description = "Please add a little more detail (at least 10 characters).";
  }
  return errors;
}
