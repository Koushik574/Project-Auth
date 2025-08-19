import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";



const Resetpassword = () => {
  //below line is like a control STATE variable used for conditonal rendering
  const [step, setStep] = useState("request");

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const [message, setMessage] = useState("");

  const navigate = useNavigate()

  const handleRequestReset = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/auth/request-reset", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }), //payload
      });

      const data = await res.json();

      if (!res.ok){ 
        setEmail("")
        throw new Error(data.message)
      }

        setMessage(data.message);

      //otp request raised successfully
      
      setStep("verify");
    } catch (err) {
      setMessage(err.message);
    }
  };

  const handleVerifyOtp = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp }), //payload
      });

      const data = await res.json();

      if (!res.ok){
        // setEmail("")
        setOtp("")
        throw new Error(data.message)
      }
      setMessage(data.message);

      //reset request raised successfully

      setStep("reset");
    } catch (err) {
      setMessage(err.message);
    }
  };

  const handleResetPassword = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, newPassword }), //payload
      });

      const data = await res.json();

      if (!res.ok){
        // setEmail("")
        setNewPassword("")
        throw new Error(data.message)
      }
      setMessage(data.message);

      //reset done successfully
      setStep("done");
    } catch (err) {
      setMessage(err.message);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 shadow-md rounded bg-white">
      <h2 className="text-2xl font-bold mb-6 text-center">Password Reset</h2>

      {
        //In the begining itself if any mistake below line will show it first no mistake then you don't worry
        message && <p className="text-blue-600 mb-4">{message}</p>
      }

      {/* my logic and idea to render each thing next by next using conditional rendering instead of routing pages and sending props */}

      {step === "request" && (
        <>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-2 border mb-4 rounded"
          />
          <button
            onClick={handleRequestReset}
            className="w-full bg-blue-500 text-white py-2 rounded"
          >
            Send OTP
          </button>
        </>
      )}

      {step === "verify" && (
        <>
         <input
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            className="w-full p-2 border mb-4 rounded"
          />
          <button
            onClick={handleVerifyOtp}
            className="w-full bg-green-500 text-white py-2 rounded"
          >
            Verify OTP
          </button>
        </>)}

      {step === "reset" && (
        <>
        <input
            type="password"
            placeholder="Enter new password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="w-full p-2 border mb-4 rounded"
          />
          <button
            onClick={handleResetPassword}
            className="w-full bg-purple-500 text-white py-2 rounded"
          >
            Reset Password
          </button>
        </>)}

      {step === "done" && (
        <button onClick={() => navigate("/")}>Log In</button>
      )}
    </div>
  );
};

export default Resetpassword;
