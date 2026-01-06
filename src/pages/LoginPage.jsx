import React, { useState } from 'react';
import ForgetPassword from './ForgetPassword';
 
 
const LoginPage = () => {
          const [showForgetPassword, setShowForgetPassword] = useState(false);
     
       if (showForgetPassword) {
         return <ForgetPassword />;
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
        <div className="md:w-1/2 flex justify-center">
        <div className="w-full max-w-md">
          <h1 className="text-black font-bold text-3xl text-center">
            Welcome Back 
          </h1>
 
          <p className="text-lg text-black text-center mb-8">
            Sign in to your billing dashboard
          </p>
           <div className="flex gap-2 mb-6">
            <button className="flex-1 bg-blue-700 py-3 text-white rounded-lg">
              Login
            </button>
            <button className="flex-1 bg-gray-300 py-3 text-black rounded-lg">
              Signup
            </button>
          </div>
        <p className='text-lg text-black '>
          Email address
        </p>
         <input
        type='email'
        placeholder='your email'
        className= 'px-32 py-3 border border-gray-300 rounded-lg mb-4'
        />
        <p className='text-lg text-black'>
          Password
        </p>
          <input
        type='password'
        placeholder='your password'
        className= 'px-32 py-3 border border-gray-300 rounded-lg mb-4'
        />
        <p className='text-sm text-gray-300 py-3'>
          Must include uppercase, lowercase, number & symbol.
        </p>
         <button
              className="bg-blue-800 px-32 py-3 rounded-lg text-white font-semibold "
              onClick={() => setShowForgetPassword(true)}
            >
              sign in
            </button>
        <div className="flex flex-col items-start text-center justify-center gap-2">
        <p className='text-base text-black py-3'>
          Don’t have an account? Create one
        </p>
       <button
              className="bg-white px-6 py-3 rounded-lg text-blue-600 font-semibold"
              onClick={() => setShowForgetPassword(true)}
            >
              forget password?
            </button>
       <p className='text-sm text-black'>
        © 2025 RevAppayya IT Services Pvt. Ltd. All rights reserve
       </p>
       </div>
        </div>
    </div>
    </div>
 
   
   
  );
};
 
export default LoginPage