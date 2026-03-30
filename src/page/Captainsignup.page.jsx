import React, { useState } from "react";
import { Link } from "react-router-dom";

const Captainsignuppage = () => {
  const [step, setStep] = useState("1");
  return (
    <div className="h-screen flex flex-col gap-2 pt-5 justify-evenly pb-5">
      <h1 className="text-3xl text-black">Ride</h1>
      {step === "1" ? (
        <div>
          <h1 className="text-3xl text-center bg-green-600 text-white font-bold w-[97%] mx-auto rounded-xs">
            Captain Details
          </h1>
          <form className="p-3 flex flex-col gap-3">
            <div className="flex flex-col gap-2">
              <h2 className="text-2xl font-semibold">What's your Name</h2>
              <div className="flex gap-2">
                <input
                  type="text"
                  required
                  className="p-2 border-2 outline-blue-500 rounded-xs w-[50%]"
                  placeholder="First name"
                />
                <input
                  type="text"
                  required
                  className="p-2 border-2 outline-blue-500 rounded-xs w-[50%]"
                  placeholder="Last name"
                />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <h2 className="text-2xl font-semibold">Enter email</h2>
              <input
                type="email"
                required
                className="p-2 border-2 outline-blue-500 rounded-xs"
                placeholder="email@example.com"
                autoComplete="true"
              />
            </div>
            <div className="flex flex-col gap-2">
              <h2 className="text-2xl font-semibold">Enter Password</h2>
              <input
                type="password"
                required
                className="p-2 border-2 outline-blue-500 rounded-xs"
                placeholder="********"
                autoComplete="true"
              />
            </div>
            <button
              onClick={() => setStep("")}
              className="bg-black text-white font-semibold p-2 cursor-pointer rounded-xs"
            >
              Continue
            </button>
            <p className="w-full text-center">
              Already have a captain account?{" "}
              <Link
                to="/captain-login"
                className="text-blue-600 cursor-pointer"
              >
                log in
              </Link>
            </p>
          </form>
        </div>
      ) : (
        <div>
          <h1 className="text-3xl text-center bg-blue-600 text-white font-bold w-[97%] mx-auto rounded-xs">
            Vehicle Details
          </h1>

          <form className="p-3 flex flex-col gap-3">
            <div className="flex flex-col gap-2">
              <h2 className="text-2xl font-semibold">Vehicle Color</h2>
                <input
                  type="text"
                  required
                  className="p-2 border-2 outline-blue-500 rounded-xs"
                  placeholder="First name"
                />
            </div>
            <div className="flex flex-col gap-2">
              <h2 className="text-2xl font-semibold">Vehicle No.</h2>
              <input
                type="text"
                required
                className="p-2 border-2 outline-blue-500 rounded-xs"
                placeholder="JH03D1434"
              />
            </div>
            <div className="flex flex-col gap-2">
              <h2 className="text-2xl font-semibold">Vehicle Type</h2>
            <select name="vehilcetype">
                <option value="motorcycle">Motorcycle</option>
                <option value="auto">Auto</option>
                <option value="car">Car</option>
            </select>
            </div>
            <button className="bg-black text-white font-semibold p-2 cursor-pointer rounded-xs">
              Register
            </button>
            <p className="w-full text-center">
              Already have a captain account?{" "}
              <Link
                to="/captain-login"
                className="text-blue-600 cursor-pointer"
              >
                log in
              </Link>
            </p>
          </form>
        </div>
      )}
      <div className="flex flex-col px-3 gap-3 justify-center items-center">
        <p className="text-xs text-gray-600 mt-4">
          By registering, you agree to our Terms of Service and Privacy Policy.
          We collect basic information like your name, phone number, and
          location to provide ride booking services and ensure a safe
          experience.
        </p>
      </div>
    </div>
  );
};

export default Captainsignuppage;
