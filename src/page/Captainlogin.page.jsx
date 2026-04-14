import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useLogincaptain } from "../Mutations/captain.mutation";

const Captainloginpage = () => {
  const navigate = useNavigate();
  const [captaindata, setCaptaindata] = useState({
    email: "",
    password: "",
  });
  const { mutateAsync, isPending } = useLogincaptain();
  const handleLogincaptain = async (e) => {
    e.preventDefault();

    try {
      console.log(captaindata);
      await mutateAsync(captaindata);
      setCaptaindata({
        email: "",
        password: "",
      });
      navigate("/home");
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className="h-screen flex flex-col gap-4 pt-5 justify-between pb-5">
      <form onSubmit={(e)=>handleLogincaptain(e)} className="p-3 flex flex-col gap-3">
        <h1 className="text-3xl text-black">Ride</h1>
        <div className="flex flex-col gap-2">
          <h2 className="text-2xl font-semibold">What's your email</h2>
          <input
            type="text"
            required
            className="p-2 border-2 outline-blue-500 rounded-xs"
            placeholder="email@example.com"
            value={captaindata.email}
            onChange={(e) =>
              setCaptaindata({ ...captaindata, email: e.target.value })
            }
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
            value={captaindata.password}
            onChange={(e) =>
              setCaptaindata({ ...captaindata, password: e.target.value })
            }
          />
        </div>
        <button type="submit" className="bg-black text-white font-semibold p-2 cursor-pointer rounded-xs">
          Submit
        </button>
        <p className="w-full text-center">
          Want to drive with us?{" "}
          <Link to="/captain-signup" className="text-blue-600 cursor-pointer">
            Sign up as a captain
          </Link>
        </p>
      </form>
      <div className="flex flex-col px-3 gap-3 justify-center items-center">
        <button
          onClick={() => navigate("/login")}
          className="bg-orange-400 text-white font-semibold p-2 cursor-pointer rounded-xs w-full"
        >
          Sign In as User
        </button>
      </div>
    </div>
  );
};

export default Captainloginpage;
