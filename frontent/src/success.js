import React from "react";
import { Link } from "react-router-dom";

function Success() {
  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-success">
      <div className="bg-white p-5 rounded text-center">
        <h2 className="text-success"> Signup Successful</h2>
        <p>Your account has been created successfully.</p> 

        <Link to="/" className="btn btn-primary mt-3">
          Go To Login
        </Link>
      </div>
    </div>
  );
}

export default Success;







