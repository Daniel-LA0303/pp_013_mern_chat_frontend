import React, { useEffect, useState } from "react";
import Cookies from "js-cookie";
import axios from "axios";


function useGetAllUsers() {

  // all users state
  const [allUsers, setAllUsers] = useState([]);

  // loading
  const [loading, setLoading] = useState(false);

  // useEffect to get all users from api
  useEffect(() => {
    const getUsers = async () => {
      setLoading(true);
      try {
        const token = Cookies.get("jwt");
        const response = await axios.get("/api/user/allusers", {
          credentials: "include",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setAllUsers(response.data);
        setLoading(false);
      } catch (error) {
        console.log("Error in useGetAllUsers: " + error);
      }
    };
    getUsers();
  }, []);
  
  return [allUsers, loading];
}

export default useGetAllUsers;
