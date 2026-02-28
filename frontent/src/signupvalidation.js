const validation = (values) => {
  const errors = {};

  if (!values.userType) {
    errors.userType = "User type is required";
  } else {
    errors.userType = "";
  }

  if (!values.name.trim()) {
    errors.name = "Name is required";
  } else {
    errors.name = "";
  }

  if (!values.email) {
    errors.email = "Email is required";
  } else if (
    !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email)
  ) {
    errors.email = "Invalid email address";
  } else {
    errors.email = "";
  }

  if (!values.mobile) {
    errors.mobile = "Mobile number is required";
  } else if (!/^\d{10}$/.test(values.mobile)) {
    errors.mobile = "Mobile must be 10 digits";
  } else {
    errors.mobile = "";
  }

  if (!values.password) {
    errors.password = "Password is required";
  } else if (values.password.length < 6) {
    errors.password = "Password must be at least 6 characters";
  } else {
    errors.password = "";
  }

  if (values.userType === "Teacher") {
    if (!values.tid) {
      errors.tid = "Teacher ID is required";
    } else {
      errors.tid = "";
    }

    if (!values.position) {
      errors.position = "Position is required";
    } else {
      errors.position = "";
    }

    if (!values.highest) {
      errors.highest = "Highest qualification is required";
    } else {
      errors.highest = "";
    }
  }

  return errors;
};

export default validation;