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
  const {authUser, setAuthUser} = useAuth();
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
    <div className="w-[30%] bg-gray-500 p-5 rounded-md mx-3 h-[94vh] text-white">
      <div className="flex justify-between">
        <div>
          <h1 className="font-bold text-2xl text-slate-600">Chats</h1>
          <h2 className="text-normal text-slate-600">Welcome <span className="font-bold">{authUser.user.email}</span></h2>
        </div>
        <div className="align-bottom flex flex-col items-center justify-start ">
          <button>
            <CiLogout
              className="p-2 hover:bg-blue-500 rounded-lg duration-300 text-slate-800 hover:text-white text-5xl"
              onClick={handleLogout}
            />
          </button>
        </div>
      </div>
      <Search />

      {/* users form users */}
      <div className=" overflow-y-auto">
        <Users />
      </div>
    </div>

  );
}

export default Left;
