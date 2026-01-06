import React from 'react';
import { BrowserRouter, Routes, Route} from 'react-router-dom';
 
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import ForgetPassword from "./pages/ForgetPassword";
import Navbar from "./Navbar/Navbar";


const App = () => {
  return (
    <BrowserRouter>
     

      {/* navbar */}
      <Navbar/>
      <Routes>
        <Route path="/" element={<LandingPage/>} />
        <Route path="/login" element={<LoginPage/>} />
        <Route path="/forgetpassword" element={<ForgetPassword/>} />
      </Routes>
    </BrowserRouter>
  )
}
 
export default App