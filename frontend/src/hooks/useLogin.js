import { useState, useContext } from "react";
import Swal from "sweetalert2";
import { AuthContext } from "../context/authContext";
import { jwtDecode } from "jwt-decode";

export const useLogin = function () {
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const { dispatch } = useContext(AuthContext);
  const login = async function (fields) {
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "Application/json" },
      body: JSON.stringify(fields),
    });
    const json = await response.json();
    if (response.ok) {
      Swal.fire({
        title: "Success!",
        text: "Login Successfull.",
        icon: "success",
      }).then(() => {
        const token = json.token;
        const decodedToken = jwtDecode(token);
        decodedToken.token = token;
        localStorage.setItem("token", JSON.stringify(token));
        dispatch({ type: "LOGIN", payload: decodedToken });
      });
    } else {
      Swal.fire({
        title: "Error!",
        text: json.error,
        icon: "error",
      });
    }
  };
  return [login, error, isLoading];
};
