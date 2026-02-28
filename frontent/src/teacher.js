import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import validation from './signupvalidation'

function Signup() {

  const [userType, setUserType] = useState("");   // 👈 IMPORTANT
  const [errors, setErrors] = useState({});

  const [values, setValues] = useState({
    tid: "",
    name: "",
    father: "",
    address: "",
    mother: "",
    mobile: "",
    dob: "",
    email: "",
    password: "",
    gender: "",
    language: "",
    course: "",
    position: "",
    highest: ""
  });

  const navigate = useNavigate();

  // Normal Input
  const handleInput = (e) => {
    setValues({
      ...values,
      [e.target.name]: e.target.value
    });
  };

  // User Type Change
  const handleUserType = (e) => {
    const type = e.target.value;
    setUserType(type);

    // Student select kare to teacher fields clear
    if (type === "Student") {
      setValues({
        ...values,
        tid: "",
        position: "",
        highest: ""
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validation(values);
    setErrors(validationErrors);

    const noErrors = Object.values(validationErrors).every(
      (err) => err === ""
    );

    if (noErrors) {
      axios.post("https://your-backend-url.com/signup", values)
        .then(() => {
          navigate("/success");
        })
        .catch(err => console.log(err));
    }
  };

  return (
    <div className='d-flex justify-content-center align-items-center bg-black py-5'>
      <div className='bg-white p-4 rounded w-50'>
        <h2 className='fw-bold mb-3'>Sign-Up</h2>

        <form onSubmit={handleSubmit}>

          {/* USER TYPE */}
          <div className='mb-3'>
            <label><strong>User Type</strong></label>
            <select
              className='form-control'
              value={userType}
              onChange={handleUserType}
            >
              <option value="">Select</option>
              <option value="Student">Student</option>
              <option value="Teacher">Teacher</option>
            </select>
          </div>

          {/* 👇 Ye 3 sirf Teacher ke liye show honge */}

          {userType === "Teacher" && (
            <>
              <div className='mb-2'>
                <label><strong>Teacher Id</strong></label>
                <input
                  type='text'
                  name='tid'
                  value={values.tid}
                  onChange={handleInput}
                  className='form-control'
                />
              </div>

              <div className='mb-2'>
                <label><strong>Position</strong></label>
                <input
                  type='text'
                  name='position'
                  value={values.position}
                  onChange={handleInput}
                  className='form-control'
                />
              </div>

              <div className='mb-2'>
                <label><strong>Highest Qualification</strong></label>
                <select
                  name='highest'
                  value={values.highest}
                  onChange={handleInput}
                  className='form-control'
                >
                  <option value="">Select</option>
                  <option value="UG">UG</option>
                  <option value="PG">PG</option>
                  <option value="PHD">PHD</option>
                </select>
              </div>
            </>
          )}

          {/* NORMAL FIELDS */}

          <div className='mb-2'>
            <label><strong>Name</strong></label>
            <input type='text' name='name' onChange={handleInput} className='form-control'/>
            {errors.name && <span className='text-danger small'>{errors.name}</span>}
          </div>

          <div className='mb-2'>
            <label><strong>Father Name</strong></label>
            <input type='text' name='father' onChange={handleInput} className='form-control'/>
          </div>

          <div className='mb-2'>
            <label><strong>Address</strong></label>
            <input type='text' name='address' onChange={handleInput} className='form-control'/>
          </div>

          <div className='mb-2'>
            <label><strong>Mother Name</strong></label>
            <input type='text' name='mother' onChange={handleInput} className='form-control'/>
          </div>

          <div className='mb-2'>
            <label><strong>Mobile</strong></label>
            <input type='text' name='mobile' onChange={handleInput} className='form-control'/>
            {errors.mobile && <span className='text-danger small'>{errors.mobile}</span>}
          </div>

          <div className='mb-2'>
            <label><strong>Email</strong></label>
            <input type='email' name='email' onChange={handleInput} className='form-control'/>
            {errors.email && <span className='text-danger small'>{errors.email}</span>}
          </div>

          <div className='mb-2'>
            <label><strong>DOB</strong></label>
            <input type='date' name='dob' onChange={handleInput} className='form-control'/>
            {errors.dob && <span className='text-danger small'>{errors.dob}</span>}
          </div>

          <div className='mb-2'>
            <label><strong>Course</strong></label>
            <select name='course' onChange={handleInput} className='form-control'>
              <option value="BCA">BCA</option>
              <option value="BSC">BSC</option>
              <option value="BBA">BBA</option>
            </select>
          </div>

          <div className='mb-2'>
            <label><strong>Gender</strong></label><br/>
            <input type='radio' name='gender' value='Male' onChange={handleInput}/> Male
            <input type='radio' name='gender' value='Female' onChange={handleInput} className='ms-3'/> Female
          </div>

          <div className='mb-2'>
            <label><strong>Language</strong></label><br/>
            <input type='radio' name='language' value='Hindi' onChange={handleInput}/> Hindi
            <input type='radio' name='language' value='English' onChange={handleInput} className='ms-3'/> English
          </div>

          <div className='mb-3'>
            <label><strong>Password</strong></label>
            <input type='password' name='password' onChange={handleInput} className='form-control'/>
            {errors.password && <span className='text-danger small'>{errors.password}</span>}
          </div>

          <button type='submit' className='btn btn-success w-100 mt-2'>Sign Up</button>

          <Link to="/" className='btn btn-light border w-100 mt-2'>
            Already have an account? <b>Login</b>
          </Link>

        </form>
      </div>
    </div>
  )
}

export default Signup;