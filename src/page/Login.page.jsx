import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useLoginuser } from "../Mutations/user.mutation";
import { Loader } from "lucide-react";

const Loginpage = () => {
  const navigate = useNavigate();
  const [userdata, setUserdata] = useState({
    email: "",
    password: "",
  });

  const { mutateAsync, isPending } = useLoginuser();

  const handleLoginuser = async (e) => {
    e.preventDefault();
    try {
      console.log("login user: ", userdata);
      await mutateAsync(userdata);
      navigate("/home");
    } catch (error) {
      console.log("error in login ");
    }
  };
  return (
    <div className="h-screen flex flex-col gap-4 pt-5 justify-between pb-5">
      <form onSubmit={(e)=>handleLoginuser(e)} className="p-3 flex flex-col gap-3">
        <h1 className="text-3xl text-black">Ride</h1>
        <div className="flex flex-col gap-2">
          <h2 className="text-2xl font-semibold">What's your email</h2>
          <input
            type="text"
            required
            className="p-2 border-2 outline-blue-500 rounded-xs"
            placeholder="email@example.com"
            value={userdata?.email}
            onChange={(e) =>
              setUserdata({ ...userdata, email: e.target.value })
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
            value={userdata?.password}
            onChange={(e) =>
              setUserdata({ ...userdata, password: e.target.value })
            }
          />
        </div>
        <button type="submit" className="bg-black text-white font-semibold p-2 cursor-pointer rounded-xs">
          <span className="flex text-center w-full justify-center items-center gap-2">
            <h2>Login </h2>
            {isPending ? <Loader className="animate-spin" /> : ""}
          </span>
        </button>
        <p className="w-full text-center">
          New User?{" "}
          <Link to="/signup" className="text-blue-600 cursor-pointer">
            Click here
          </Link>
        </p>
      </form>
      <div className="flex flex-col px-3 gap-3 justify-center items-center">
        <button
          onClick={() => navigate("/captain-login")}
          className="bg-green-700 text-white font-semibold p-2 cursor-pointer rounded-xs w-full"
        >
          Sign In as Captain
        </button>
      </div>
    </div>
  );
};

export default Loginpage;
