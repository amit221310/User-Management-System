import axios from 'axios';
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import validation from './signupvalidation';

function Signup() {
  const [errors, setErrors] = useState({});
  const [values, setValues] = useState({
    userType: "",
    tid: "",
    name: "",
    father: "",
    address: "",
    mother: "",
    mobile: "",
    dob: "",
    email: "",
    password: "",
    confirmPassword: "",
    gender: "",
    language: "",
    course: "",
    position: "",
    highest: ""
  });

  const navigate = useNavigate();

  const handleInput = (e) => {
    const { name, value } = e.target;
    if (name === "mobile") {
      if (/^\d*$/.test(value) && value.length <= 10) {
        setValues(prev => ({ ...prev, mobile: value }));
      }
    } else {
      setValues(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleUserType = (e) => {
    const type = e.target.value;
    setValues(prev => ({
      ...prev,
      userType: type,
      tid: type === "Student" ? "" : prev.tid,
      position: type === "Student" ? "" : prev.position,
      highest: type === "Student" ? "" : prev.highest
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validation(values);
    if (values.password !== values.confirmPassword) {
      validationErrors.confirmPassword = "Passwords do not match";
    }
    setErrors(validationErrors);
    const noErrors = Object.values(validationErrors).every(err => err === "");
    if (noErrors) {
      try {
        const res = await axios.post("http://localhost:8081/signup", values);
        if (res.data.message === "Signup Successful") {
          navigate("/success");
        } else {
          alert(res.data.message);
        }
      } catch (err) {
        alert("Server Error");
      }
    }
  };

  const handleLanguageChange = (lang) => {
    
    const langs = values.language ? values.language.split(",") : [];
    if (langs.includes(lang)) {
      setValues(prev => ({
        ...prev,
        language: langs.filter(l => l !== lang).join(",")
      }));
    } else {
      setValues(prev => ({
        ...prev,
        language: langs.length > 0 ? prev.language + "," + lang : lang
      }));
    }
  };
  

  return (
    <div className='d-flex justify-content-center align-items-center bg-black py-5'>
      <div className='bg-white p-4 rounded w-50'>
        <h2 className='fw-bold mb-3'>Sign-Up</h2>
        <form onSubmit={handleSubmit}>
          <div className='mb-2'>
            <label><strong>User Type</strong></label>
            <select name="userType" className='form-control' value={values.userType} onChange={handleUserType}>
              <option value="">Select</option>
              <option value="student">student</option>
              <option value="teacher">teacher</option>
            </select>
            {errors.userType && <span className='text-danger small'>{errors.userType}</span>}
          </div>

          {values.userType === "Teacher" && (
            <div className='mb-2'>
              <label><strong>Teacher Id</strong></label>
              <input type='text' placeholder='Enter Id' name='tid' value={values.tid} onChange={handleInput} className='form-control'/>
              {errors.tid && <span className='text-danger small'>{errors.tid}</span>}
            </div>
          )}

          <div className='mb-2'>
            <label><strong>Name</strong></label>
            <input type='text' placeholder='Enter Name' name='name' value={values.name} onChange={handleInput} className='form-control'/>
            {errors.name && <span className='text-danger small'>{errors.name}</span>}
          </div>

          <div className='mb-2'>
            <label><strong>Father Name</strong></label>
            <input type='text' placeholder='Father' name='father' value={values.father} onChange={handleInput} className='form-control'/>
          </div>
          <div className='mb-2'>
            <label><strong>Mother Name</strong></label>
            <input type='text' placeholder='Mother' name='mother' value={values.mother} onChange={handleInput} className='form-control'/>
          </div>
          <div className='mb-2'>
            <label><strong>Address</strong></label>
            <input type='text' name='address' placeholder='Enter Address' value={values.address} onChange={handleInput} className='form-control'/>
          </div>
          <div className='mb-2'>
            <label><strong>Mobile</strong></label>
            <input type='text' placeholder='Enter Number' name='mobile' value={values.mobile} onChange={handleInput} className='form-control'/>
            {errors.mobile && <span className='text-danger small'>{errors.mobile}</span>}
          </div>

          <div className='mb-2'>
            <label><strong>Email</strong></label>
            <input type='email' placeholder='Enter Email' name='email' value={values.email} onChange={handleInput} className='form-control'/>
            {errors.email && <span className='text-danger small'>{errors.email}</span>}
          </div>
          <div className='mb-2'>
            <label><strong>DOB</strong></label>
            <input type='date' name='dob' value={values.dob} onChange={handleInput} className='form-control'/>
          </div>
          <div className='mb-2'>
            <label><strong>Course</strong></label>
            <select name='course' value={values.course} onChange={handleInput} className='form-control'>
              <option value="">Select Course</option>
              <option value="BCA">BCA</option>
              <option value="BSC">BSC</option>
              <option value="BBA">BBA</option>
            </select>
          </div>

          <div className='mb-2'>
            <label><strong>Gender</strong></label><br/>
            <input type='radio' name='gender' value='Male' checked={values.gender === "Male"} onChange={handleInput}/> Male
            <input type='radio' name='gender' value='Female' className='ms-3' checked={values.gender === "Female"} onChange={handleInput}/> Female
          </div>

          <div className='mb-2'>
            <label><strong>Language</strong></label><br/>
            <input type='checkbox' checked={values.language.includes("Hindi")} onChange={() => handleLanguageChange("Hindi")}/> Hindi
            <input type='checkbox' className='ms-3' checked={values.language.includes("English")} onChange={() => handleLanguageChange("English")}/> English
          </div>

          {values.userType === "Teacher" && (
            <>
              <div className='mb-2'>
                <label><strong>Position</strong></label>
                <input type='text' name='position' value={values.position} onChange={handleInput} className='form-control'/>
                {errors.position && <span className='text-danger small'>{errors.position}</span>}
              </div>
              <div className='mb-2'>
                <label><strong>Highest Qualification</strong></label>
                <select name='highest' value={values.highest} onChange={handleInput} className='form-control'>
                  <option value="">Select</option>
                  <option value="UG">UG</option>
                  <option value="PG">PG</option>
                  <option value="PHD">PHD</option>
                </select>
                {errors.highest && <span className='text-danger small'>{errors.highest}</span>}
              </div>
            </>
          )}

          <div className='mb-2'>
            <label><strong>Password</strong></label>
            <input type='password' name='password' value={values.password} onChange={handleInput} className='form-control'/>
            {errors.password && <span className='text-danger small'>{errors.password}</span>}
          </div>

          <div className='mb-3'>
            <label><strong>Confirm Password</strong></label>
            <input type='password' name='confirmPassword' value={values.confirmPassword} onChange={handleInput} className='form-control'/>
            {errors.confirmPassword && <span className='text-danger small'>{errors.confirmPassword}</span>}
          </div>

          <button type='submit' className='btn btn-success w-100 mt-2'>Sign Up</button>
          <Link to="/" className='btn btn-light border w-100 mt-2'>Already have an account? <b>Login</b></Link>
        </form>
      </div>
    </div>
  );
}

export default Signup;