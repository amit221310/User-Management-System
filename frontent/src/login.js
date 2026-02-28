import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import validation from './loginvalidation';

function Login() {
    const navigate = useNavigate();

    const [values, setValues] = useState({
        userType: "",
        email: "",
        password: ""
    });

    const [errors, setErrors] = useState({});
    const [serverError, setServerError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleInput = (event) => {
        const { name, value } = event.target;
        setValues(prev => ({ ...prev, [name]: value }));
        setServerError(""); 
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        const validationErrors = validation(values);
        setErrors(validationErrors);

        const noErrors = Object.values(validationErrors).every(err => err === "");

        if (noErrors) {
            setLoading(true);

            axios.post('http://localhost:8081/login', values)
                .then(res => {
                    setLoading(false);

                    localStorage.setItem('user', JSON.stringify(res.data.user));

                    const role = res.data.user.userType.toLowerCase();

                    if (role === "admin") {
                        navigate('/admin');
                    } 
                    else if (role === "teacher") {
                        navigate('/teacher');
                    } 
                    else if (role === "student") {
                        navigate('/student-dashboard');
                    } 
                    else {
                        setServerError("Invalid user type");
                    }
                })
                .catch(err => {
                    setLoading(false);
                    const msg = err.response?.data?.message || "Server se connect nahi ho pa raha";
                    setServerError(msg);
                });
        }
    };

    return (
        <div className='d-flex justify-content-center align-items-center bg-black vh-100'>
            <div className='bg-white p-4 rounded w-50'>
                <h2 className='mb-3'>Login</h2>

                <form onSubmit={handleSubmit}>

                    {serverError && (
                        <div className="alert alert-danger">
                            {serverError}
                        </div>
                    )}

                    <div className="mb-3 text-start">
                        <label className="form"><strong>User-Type</strong></label>
                        <select name="userType" className="form-select" onChange={handleInput} value={values.userType}>
                            
                            <option value="student">Student</option>
                            <option value="teacher">Teacher</option>
                            <option value="admin">Admin</option>
                        </select>

                        {errors.userType && <span className='text-danger small'>{errors.userType}</span>}
                    </div>

                    <div className='mb-3'>
                        <label><strong>Email</strong></label>
                        <input type='email'name='email'placeholder='Enter email'onChange={handleInput}value={values.email}className='form-control'/>
                        {errors.email && <span className='text-danger small'>{errors.email}</span>}
                    </div>

                    <div className='mb-3'>
                        <label><strong>Password</strong></label>
                        <input type='password'name='password'placeholder='Enter password'onChange={handleInput} value={values.password}className='form-control'/>
                        {errors.password && <span className='text-danger small'>{errors.password}</span>}
                    </div>

                    <button type='submit' className='btn btn-success w-100 mb-2'disabled={loading}>
                        {loading ? "Logging in..." : "Log in"}
                    </button>  

                    <Link to="/signup" className='btn btn-outline-primary w-100 text-decoration-none'> Create Account</Link>
                </form>
            </div>
        </div>
    );
}

export default Login;