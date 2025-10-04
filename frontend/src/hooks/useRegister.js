import { useState, useContext } from "react";
import Swal from "sweetalert2";
import { AuthContext } from "../context/authContext";

export const useRegister = function () {
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const { dispatch } = useContext(AuthContext);

  const register = async function (fields) {
    const response = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "Application/json" },
      body: JSON.stringify(fields),
    });
    const json = await response.json();
    if (response.ok) {
      Swal.fire({
        title: "Success!",
        text: "User registered successfully. Please log in to your account.",
        icon: "success",
      });
      return true;
    } else {
      Swal.fire({
        title: "Error!",
        text: json.error,
        icon: "error",
      });
      return false;
    }
  };

  return [register, error, isLoading];
};
