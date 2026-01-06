import React, { useState } from 'react';
import LoginPage from './LoginPage';
 
 
const LandingPage = () => {
        const [showLogin, setShowLogin] = useState(false);
 
  if (showLogin) {
    return <LoginPage />;
  }
  return (
       <div className="w-full">
 
      <div
        className="w-full h-[90vh] bg-center bg-cover relative"
        style={{ backgroundImage: "url('blue.png')" }}
      >
        <div className="text-black font-bold bg-black-500"></div>
        <div className=" flex flex-col items-center justify-center h-full text-center text-white px-5">
          <p className="text-blue-400 text-4xl font-bold ">
            Welcome to RITS Billing Suite.
          </p>
          <h1 className="text-lg md:text-lg font-bold mt-3 ">
            Manage your business billing effortlessly. Generate invoices, track inventory, scan barcodes, and export reports with ease. Designed for shop vendors to simplify daily operations.
          </h1>
 
                 <div className="flex gap-4 mt-6">
            <button
              className="bg-blue-700 px-6 py-3 rounded-lg text-white font-semibold"
              onClick={() => setShowLogin(true)}
            >
              Get Started
            </button>
          </div>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-6 flex flex-col justify-center items-center">
        <img
        src="dashboard.png"
        alt="img"
        className="w-[700px] rounded-xl"
        />
      </div>
      <div className="   md:flex-cols-2  text-center">
        <h1 className="text-center font-bold justify-center text-black text-4xl py-5">
          Key Features
        </h1>
       <div className="flex flex-col md:flex-row text-center justify-center gap-10">
         <div className="flex flex-col gap-4">
           <h2 className="text-black font-bold text-3xl">Quick Billing</h2>
          <p className="text-lg text-black">Create invoices in seconds.</p>
         </div>
          <div className="flex flex-col gap-4">
           <h2 className="text-black font-bold text-3xl">GST Ready</h2>
           <p className="text-lg text-black">Fully compliant with GST standards.</p>
       </div>
          <div className="flex flex-col gap-4">
           <h2 className="text-black font-bold text-3xl">Export Invoices</h2>
           <p className="text-lg text-black">Export invoices to Excel easily.</p>
       </div>
         <div className="flex flex-col gap-4">
           <h2 className="text-black font-bold text-3xl">Generate Quotations</h2>
           <p className="text-lg text-black">Create professional quotations instantly.</p>
       </div>
      </div>
      </div>
      </div>
  );
};
 
 
 
 
export default LandingPage
 