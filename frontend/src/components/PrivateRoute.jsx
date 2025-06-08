import React, { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";

const PrivateRoute = () => {
  const [isLogged, setIsLogged] = useState(() =>
    JSON.parse(localStorage.getItem("isLoggedin"))
  );
  console.log(isLogged);

  if (!isLogged) {
    <Navigate to={"/login"} />;
  }

  return <Outlet />;
};

export default PrivateRoute;
