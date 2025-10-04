import { useEffect, useContext } from "react";
import { jwtDecode } from "jwt-decode";
import { AuthContext } from "../context/authContext";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
const GoogleSuccess = () => {
  const { dispatch } = useContext(AuthContext);
  const navigate = useNavigate();
  useEffect(() => {
    const token = new URLSearchParams(window.location.search).get("token");
    const decodedToken = jwtDecode(token);
    decodedToken.token = token;
    localStorage.setItem("token", JSON.stringify(token));
    dispatch({ type: "LOGIN", payload: decodedToken });
    Swal.fire({
      title: "Success!",
      text: "Login Successfull.",
      icon: "success",
    }).then(() => {
      switch (decodedToken.role) {
        case "accountholder":
          navigate("/accountholder/accountsummary");
          break;
        case "admin":
          navigate("/admin/users");
          break;
        case "staff":
          navigate("/staff/accounts");
          break;
        default:
          navigate("/");
      }
    });
  }, [dispatch, navigate]);
  return <></>;
};

export default GoogleSuccess;
