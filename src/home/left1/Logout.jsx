import React, { useState } from "react";
import { TbLogout2 } from "react-icons/tb";
import axios from "axios";
import Cookies from "js-cookie";
import toast from "react-hot-toast";

function Logout() {

  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    setLoading(true);
    try {

      const res = await axios.post("/api/user/logout");
      localStorage.removeItem("ChatApp");
      Cookies.remove("jwt");
      setLoading(false);
      toast.success("Logged out successfully");
      window.location.reload();

    } catch (error) {
      
      console.log("Error in Logout", error);
      toast.error("Error in logging out");
      
    }
  };

  return (
    <>
      <div className="hidden md:block w-[6%] lg:w-[5%] h-[94vh] bg-white rounded-md">
        <div className="p-3  align-bottom flex flex-col items-center justify-start w-full">
          <button>
            <TbLogout2
              className="text-5xl p-2 hover:bg-red-500 rounded-lg duration-300 text-slate-800 hover:text-white"
              onClick={handleLogout}
            />
          </button>
        </div>
      </div>
    </>
  );
}
export default Logout;