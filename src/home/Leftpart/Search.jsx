import React, { useEffect, useState } from "react";
import { FaSearch } from "react-icons/fa";
import useGetAllUsers from "../../context/hooks/useGetAllUsers";
import useConversation from "../../statemanage/useConversation";
import toast from "react-hot-toast";
import axios from "axios";
import { useAuth } from "../../context/AuthProvider";
import { useNavigate } from "react-router-dom";


function Search() {

  const navigate = useNavigate();

  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const {authUser, setAuthUser} = useAuth();
  const [allUsers, loading, addUser, prependUser] = useGetAllUsers();
  const { setSelectedConversation } = useConversation();

  useEffect(() => {
    if (!query) {
      setResults([]);
      return;
    }

    const delayDebounceFn = setTimeout(async () => {
      try {
        const res = await axios.get("/api/user/search", {
          params: {
            q: query,
            currentUserId: authUser.user._id, // <--- enviamos el ID del usuario logeado
          },
        });
        setResults(res.data);
      } catch (err) {
        console.error(err);
      }
    }, 300); // espera 300ms antes de disparar la búsqueda

    return () => clearTimeout(delayDebounceFn);
  }, [query, authUser]);

  const handleSelectUser = (user) => {
    // console.log("Seleccionaste:", user);
    setSelectedConversation(user); // abre el chat

  prependUser(user);

    setQuery("");
    setResults([]);

    navigate(`/chat/${user._id}`); // navega al chat con el usuario seleccionado
  };
  return (
    <div className="relative py-4">
      <input
        type="text"
        placeholder="Search users..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full p-2 border rounded"
      />

      {results.length > 0 && (
        <ul className="absolute bg-white text-black border w-full mt-1 rounded z-50 max-h-60 overflow-y-auto">
          {results.map((user) => (
            <li
              key={user._id}
              onClick={() => handleSelectUser(user)}
              className="p-2 hover:bg-blue-500 hover:text-white cursor-pointer"
            >
              {user.fullname} ({user.email})
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Search;
