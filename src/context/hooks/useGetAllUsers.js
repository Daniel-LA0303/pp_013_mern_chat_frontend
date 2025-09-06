import React, { useEffect, useState } from "react";
import Cookies from "js-cookie";
import axios from "axios";
import { useAuth } from "../AuthProvider";


function useGetAllUsers() {
  const { allUsers, addUser, prependUser, authUser } = useAuth(); // usamos el estado global
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const getUsers = async () => {
      setLoading(true);
      try {
        // const token = Cookies.get("jwt");
        const response = await axios.get("/api/user/allusers", {
          credentials: "include",
          headers: {
            Authorization: `Bearer ${authUser.token}`,
          },
        });

        // agregamos los usuarios al estado global
        response.data.forEach((user) => addUser(user));
      } catch (error) {
        console.log("Error in useGetAllUsers: " + error);
      } finally {
        setLoading(false);
      }
    };
    getUsers();
  }, [addUser]);

  // retornamos igual que antes
  return [allUsers, loading, addUser, prependUser];
}

export default useGetAllUsers;
