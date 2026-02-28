function validation(values) {
    let error = {}

    const email_pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const password_pattern =/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    if (values.email === "") {
        error.email = "Email should not be empty";
    } 
    else if (!email_pattern.test(values.email)) {
        error.email = "Email didn't match";
    } 
    else {
        error.email = "";
    }
    

    if (values.password === "") {
        error.password = "Password should not be empty";
    } 

    if (values.password === "") {
        error.password = "Password should not be empty";
    } 
    else if (!password_pattern.test(values.password)) {
        error.password = "Password must be at least 8 characters and include uppercase & lowercase letter";
    } 
    else {
        error.password = "";
    }

    return error;
}

export default validation;
