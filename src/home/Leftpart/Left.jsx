import React, { useState } from "react";
import Search from "./Search";
import Users from "./Users";
import { useAuth } from "../../context/AuthProvider";
import { TbLogout2 } from "react-icons/tb";
import { CiLogout } from "react-icons/ci";
import toast from "react-hot-toast";
import axios from "axios";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";


function Left() {

  const [loading, setLoading] = useState(false);
  const { authUser, setAuthUser } = useAuth();
  // console.log(authUser);

  const navigate = useNavigate();


  // log out
  const handleLogout = async () => {
    setLoading(true);
    try {

      await axios.post("/api/user/logout");

      // clean state. localstorage and cockies
      setAuthUser(undefined);
      localStorage.removeItem("ChatApp");
      Cookies.remove("jwt");

      setLoading(false);
      toast.success("Logged out successfully");
      navigate('/login');

    } catch (error) {

      console.log("Error in Logout", error);
      toast.error("Error in logging out");

    }
  };

  return (
    <div className="hidden sm:flex flex-col bg-gray-500 p-3 rounded-md mx-2 text-white max-h-screen w-80 h-full lg:w-96">
      {/* Header */}
      <div className="flex justify-between items-start mb-4">
        <div>
          <h1 className="font-bold text-xl lg:text-2xl text-slate-600">Chats</h1>
          <h2 className="text-sm lg:text-base text-slate-600">
            Welcome <span className="font-bold">{authUser.user.email}</span>
          </h2>
        </div>
        <div className="flex items-center">
          <button onClick={handleLogout}>
            <CiLogout className="p-2 hover:bg-blue-500 rounded-lg duration-300 text-slate-800 hover:text-white text-4xl lg:text-5xl" />
          </button>
        </div>
      </div>

      {/* Search */}
      <Search />

      {/* Users list */}
      <div className="flex-1 overflow-y-auto mt-3">
        <Users />
      </div>
    </div>


  );
}

export default Left;
