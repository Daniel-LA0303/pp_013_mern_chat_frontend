import React from "react";
import User from "./User";
import useGetAllUsers from "../../context/hooks/useGetAllUsers";

/**
 * this component only print users in sidebar left
 */
function Users({onSelect }) {

  const [allUsers, loading] = useGetAllUsers();

  // console.log(allUsers);
  return (
    <div>
      <h1 className="px-2 py-2 text-white font-semibold bg-blue-500 rounded-md text-center">
        Users
      </h1>
      <div
        className="py-2 flex-1 overflow-y-auto"
        style={{ maxHeight: "calc(84vh - 10vh)" }}
      >
        {allUsers.map((user, index) => (
          <User 
            key={index} 
            user={user} 
            onSelect={() => onSelect(onSelect)}
          />
        ))}
      </div>
    </div>
  );
}

export default Users;
