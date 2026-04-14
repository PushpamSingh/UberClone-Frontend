import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCreateUser } from "../Mutations/user.mutation";
import { Loader } from "lucide-react";

const Signuppage = () => {
  const [userdata, setUserdata] = useState({
    firstname: "",
    lastname: "",
    email: "",
    password: "",
  });
  const navigate = useNavigate();
  const { mutateAsync, isPending } = useCreateUser();
  const handleCreateuser = async (e) => {
    e.preventDefault();
    try {
      console.log(userdata);
      await mutateAsync(userdata);
      setUserdata({
        firstname: "",
        lastname: "",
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
      <form
        className="p-3 flex flex-col gap-3"
        onSubmit={(e) => handleCreateuser(e)}
      >
        <h1 className="text-3xl text-black">Ride</h1>
        <div className="flex flex-col gap-2">
          <h2 className="text-2xl font-semibold">What's your Name</h2>
          <div className="flex gap-2">
            <input
              type="text"
              required
              className="p-2 border-2 outline-blue-500 rounded-xs w-[50%]"
              placeholder="First name"
              value={userdata?.firstname}
              onChange={(e) =>
                setUserdata({ ...userdata, firstname: e.target.value })
              }
            />
            <input
              type="text"
              required
              className="p-2 border-2 outline-blue-500 rounded-xs w-[50%]"
              placeholder="Last name"
              value={userdata?.lastname}
              onChange={(e) =>
                setUserdata({ ...userdata, lastname: e.target.value })
              }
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
        <button
          type="submit"
          className="bg-black text-white font-semibold p-2 cursor-pointer rounded-xs"
        >
          <span className="flex text-center w-full justify-center items-center gap-2">
            <h2>Regiter </h2>
            {isPending ? <Loader className="animate-spin" /> : ""}
          </span>
        </button>
        <p className="w-full text-center">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600 cursor-pointer">
            log in
          </Link>
        </p>
      </form>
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

export default Signuppage;
