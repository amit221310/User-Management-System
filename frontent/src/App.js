import React from 'react'
import Login from './login'
import Signup from './signup'
import Teacher from './teacher'   
import Success from './success'
import Admin from "./admin";
import StudentDashboard from './studentdashboard'

import { BrowserRouter, Routes, Route } from 'react-router-dom'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/teacher" element={<Teacher />} />
        <Route path="/success" element={<Success />} />
         <Route path="/admin" element={<Admin />} />
         <Route path="/student-dashboard" element={<StudentDashboard />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App