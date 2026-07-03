export const validateEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

export const validatePhone = (phone) => {
  return /^\d{10}$/.test(phone);
};

export const validateEvent = (data, isUpdate = false) => {
  const errors = [];

  if (!isUpdate || data.title !== undefined) {
    if (!data.title?.trim()) errors.push('Title is required');
  }
  if (!isUpdate || data.date !== undefined) {
    if (!data.date) errors.push('Date is required');
  }
  if (!isUpdate || data.venue !== undefined) {
    if (!data.venue?.trim()) errors.push('Venue is required');
  }
  if (!isUpdate || data.seats !== undefined) {
    if (!data.seats || Number(data.seats) <= 0) errors.push('Seats must be greater than 0');
  }
  if (data.deadline && data.date) {
    if (new Date(data.deadline) >= new Date(data.date)) {
      errors.push('Registration deadline must be before event date');
    }
  }

  return errors;
};

export const validateRegistration = (data) => {
  const errors = [];

  if (!data.fullName?.trim()) errors.push('Full name is required');
  if (!data.studentId?.trim()) errors.push('Student ID is required');
  if (!data.email?.trim()) errors.push('Email is required');
  else if (!validateEmail(data.email)) errors.push('Invalid email format');
  if (!data.phone?.trim()) errors.push('Phone number is required');
  else if (!validatePhone(data.phone)) errors.push('Phone must be 10 digits');
  if (!data.department?.trim()) errors.push('Department is required');
  if (!data.year?.trim()) errors.push('Year is required');
  if (!data.college?.trim()) errors.push('College is required');
  if (!data.eventId) errors.push('Event is required');

  return errors;
};
