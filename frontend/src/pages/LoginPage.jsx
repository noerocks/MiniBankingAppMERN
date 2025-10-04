import { FcGoogle } from "react-icons/fc";
import AuthPageCover from "../components/authPageCover";
import { Link } from "react-router-dom";
import { useState } from "react";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import { useLogin } from "../hooks/useLogin";
import bank from "../assets/bank2.jpg";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [login, error, isLoading] = useLogin();
  const MySwal = withReactContent(Swal);
  const submitHandler = async function (e) {
    e.preventDefault();
    if (!email || !password) {
      Swal.fire({
        title: "Error!",
        text: "Please fill all fields.",
        icon: "error",
      });
    } else {
      await login({ email, password });
    }
  };
  const continueWithGoole = function () {
    window.location.href = `${
      import.meta.env.VITE_SERVER_URL
    }/api/auth/google?role=accountholder`;
  };
  return (
    <>
      <div className="flex w-full p-5 h-screen">
        <div className="flex-1/5 p-10 flex flex-col gap-5 h-full shadow-2xl shadow-gray-300 rounded-2xl justify-center">
          <p className="text-3xl text-red-700 font-bold">BankSecure</p>
          <p className="text-2xl">Welcome!</p>
          <form
            onSubmit={submitHandler}
            className="flex flex-col gap-5 border-b-2 border-b-gray-200 pb-5"
          >
            <input
              type="email"
              name="email"
              id="email"
              placeholder="Email"
              className="p-3 bg-gray-100 rounded-md"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="password"
              name="password"
              id="password"
              placeholder="Password"
              className="p-3 bg-gray-100"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button className="py-3 px-6 bg-red-700 hover:shadow-2xl hover:shadow-gray-300 rounded-md text-white cursor-pointer">
              Login
            </button>
          </form>
          <div className="border border-gray-400 flex justify-center items-center hover:shadow-2xl hover:shadow-gray-200 rounded-md py-3 px-6 gap-2  cursor-pointer">
            <FcGoogle className="text-2xl" />
            <button onClick={continueWithGoole}>Continue with Google</button>
          </div>
          <p className="text-gray-600">Don't have an account?</p>
          <Link
            to={"/register"}
            className="border border-gray-400 flex justify-center items-center hover:shadow-2xl hover:shadow-gray-200 rounded-md py-3 px-6 gap-2  cursor-pointer"
          >
            Create an Account
          </Link>
        </div>
        <AuthPageCover img={bank} />
      </div>
    </>
  );
};

export default LoginPage;
