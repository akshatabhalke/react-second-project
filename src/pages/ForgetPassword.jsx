import React, { useState } from 'react';
import LoginPages from './LoginPage';
 
 
const ForgetPassword = () => {
         const [showLogin, setShowLogin] = useState(false);
 
  if (showLogin) {
    return <LoginPage />;
  }
  return (
          <div className="min-h-screen flex items-center justify-center">
        <div className="hidden md:flex w-1/2 justify-center">
          <img
            src="abc.png"
            alt="business"
            className="rounded-lg max-h-[400px] object-cover"
          />
        </div>
        <div className="w-full md:w-4/5 flex flex-col items-end gap-4 mt-10">
      <h1 className=' text-black text-3xl  text-end font-bold'>
        Forgot Password? ✉️
      </h1>
      <p className='text-black text-lg text-end py-3'>
        Enter your email to receive a one-time password (OTP)
      </p>
      <p className='text-black text-lg font-bold  md:w-1/2 w-full py-1'>
        Email Address
      </p>
      <input
      type='email'
      placeholder='your email'
      className=' px-36 py-2 border border-gray-300 rounded-lg mb-4 text-center placeholder-right '
      />
          <div className="flex gap-4 mt-6">
            <button
              className="bg-blue-700 px-52 py-2 rounded-lg text-white font-semibold"
              onClick={() => setShowLogin(true)}
            >
              Get otp
            </button>
            </div>
          <div className="flex gap-4 mt-6 text-center">
            <button
              className="bg-white text-xl px-20 py-5 font-bold rounded-lg text-blue-600"
              onClick={() => setShowLogin(true)}
            >
              Back to login
            </button>
            </div>
      <p className='text-sm text-gray-300 py-4'>
        © 2025 RevAppayya IT Services Pvt. Ltd. All rights reserved.
      </p>
    </div>
    </div>
  )
}
 
export default ForgetPassword