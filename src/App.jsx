import React from "react";
import Left from "./home/Leftpart/Left";
import Right from "./home/Rightpart/Right";
import Signup from "./components/Signup";
import Login from "./components/Login";
import { useAuth } from "./context/AuthProvider";
import { Toaster } from "react-hot-toast";
import Logout from "./home/left1/Logout";

import { Navigate, Route, Routes } from "react-router-dom";
function App() {

  const [authUser, setAuthUser] = useAuth();

  console.log(authUser);
  
  return (
    <>
      <Routes>
        <Route
          path="/"
          element={
            authUser ? (
              <div className="flex h-[100vh] items-center m-auto w-[98vw] md:w-[95vw] lg:w-[80vw]">
                {/* maybe logout will be a sidebar */}
                <Logout />
                <Left />
                <Right />
              </div>


            
            ) : (
              <Navigate to={"/login"} />
            )
          }
        />
        <Route
          path="/login"
          element={authUser ? <Navigate to="/" /> : <Login />}
        />
        <Route
          path="/signup"
          element={authUser ? <Navigate to="/" /> : <Signup />}
        />
      </Routes>
      <Toaster />
    </>
  );
}

export default App;













 