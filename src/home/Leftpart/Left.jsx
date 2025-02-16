import React from "react";
import Search from "./Search";
import Users from "./Users";
import { useAuth } from "../../context/AuthProvider";
 

function Left() {

    const [authUser] = useAuth();
    console.log(authUser);

  return (
    <div className="w-[30%] bg-white p-5 rounded-md mx-3 h-[94vh]">
      <h1 className="font-bold text-2xl text-slate-600">Chats</h1>
      <h2 className="text-normal text-slate-600">Welcome <span className="font-bold">{authUser.user.email}</span></h2>

      <Search />
      <div className=" overflow-y-auto">
        <Users />
      </div>
    </div>
  
  );
}

export default Left;
