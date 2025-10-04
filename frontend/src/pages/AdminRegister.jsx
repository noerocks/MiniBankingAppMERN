import { FcGoogle } from "react-icons/fc";
import AuthPageCover from "../components/authPageCover";
import { Link } from "react-router-dom";
import validator from "validator";
import { useEffect, useState } from "react";
import ErrorMessage from "../components/ErrorMessage";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import { useRegister } from "../hooks/useRegister";
import bank from "../assets/bank3.jpg";

const AdminRegisterPage = () => {
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState(false);
  const [password2, setPassword2] = useState("");
  const [role, setRole] = useState("admin");
  const [matchError, setMatchError] = useState(true);
  const [register, error, isLoading] = useRegister();
  const MySwal = withReactContent(Swal);
  const submitHandler = async function (e) {
    e.preventDefault();
    if (!email || !firstName || !lastName || !password || !password2) {
      Swal.fire({
        title: "Error!",
        text: "Please fill all fields.",
        icon: "error",
      });
    } else if (
      !validator.isEmail(email) ||
      !validator.isStrongPassword(password) ||
      password2 !== password
    ) {
      Swal.fire({
        title: "Error!",
        text: "Some inputs are still invalid.",
        icon: "error",
      });
    } else {
      await register({
        email,
        firstName,
        lastName,
        password,
        role: role,
        displayName: `${firstName} ${lastName}`,
      });
    }
  };
  const continueWithGoole = function () {
    window.location.href = `${
      import.meta.env.VITE_SERVER_URL
    }/api/auth/google?role=${role}`;
  };
  const validateEmail = function (e) {
    const emailValue = e.target.value;
    setEmail(emailValue);
    if (!validator.isEmail(emailValue) && emailValue !== "") {
      setEmailError(true);
    } else {
      setEmailError(false);
    }
  };
  const validatePassword = function (e) {
    const passwordValue = e.target.value;
    setPassword(passwordValue);
    if (!validator.isStrongPassword(passwordValue) && passwordValue !== "") {
      setPasswordError(true);
    } else {
      setPasswordError(false);
    }
  };
  const isPasswordAMatch = function (e) {
    const password2Value = e.target.value;
    setPassword2(password2Value);
    if (password2Value !== password && password2Value !== "") {
      setMatchError(false);
    } else {
      setMatchError(true);
    }
  };
  useEffect(() => {
    console.log(role);
  }, [role]);

  return (
    <>
      <div className="flex w-full p-5 h-screen">
        <div className="flex-1/5 p-5 flex flex-col gap-3 h-full shadow-xl shadow-gray-200 rounded-2xl justify-center">
          <p className="text-3xl text-red-700 font-bold">Online Banking</p>
          <p className="text-2xl">Create an Account</p>
          <form
            onSubmit={submitHandler}
            className="flex flex-col gap-5 border-b-2 border-b-gray-200 pb-3"
          >
            <input
              type="email"
              name="email"
              id="email"
              placeholder="Email"
              className="p-3 bg-gray-100 rounded-md"
              value={email}
              onChange={validateEmail}
            />
            {emailError && <ErrorMessage message={"Invalid Email."} />}
            <input
              type="text"
              name="firstName"
              id="firstName"
              placeholder="First Name"
              className="p-3 bg-gray-100 rounded-md"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
            <input
              type="text"
              name="lastName"
              id="lastName"
              placeholder="Last Name"
              className="p-3 bg-gray-100 rounded-md"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
            <input
              type="password"
              name="password"
              id="password"
              placeholder="Password"
              className="p-3 bg-gray-100"
              value={password}
              onChange={validatePassword}
            />
            {passwordError && (
              <ErrorMessage
                message={
                  "Use 8+ characters with uppercase, lowercase, number, and special symbol."
                }
              />
            )}
            <input
              type="password"
              name="password2"
              id="password2"
              placeholder="Confirm Password"
              className="p-3 bg-gray-100"
              value={password2}
              onChange={isPasswordAMatch}
            />
            <select
              name="role"
              className="p-3 bg-gray-100"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="admin">Admin</option>
              <option value="staff">Staff</option>
            </select>
            {!matchError && <ErrorMessage message={"Passwords must match."} />}
            <button className="py-3 px-6 bg-red-700 hover:shadow-2xl hover:shadow-gray-300 rounded-md text-white cursor-pointer">
              Register
            </button>
          </form>
          <div
            onClick={continueWithGoole}
            className="border border-gray-400 flex justify-center items-center hover:shadow-2xl hover:shadow-gray-200 rounded-md py-3 px-6 gap-2  cursor-pointer"
          >
            <FcGoogle className="text-2xl" />
            <button>Continue with Google</button>
          </div>
          <p className="text-gray-600">Already have an account?</p>
          <Link
            to={"/login"}
            className="border border-gray-400 flex justify-center items-center hover:shadow-2xl hover:shadow-gray-200 rounded-md py-3 px-6 gap-2  cursor-pointer"
          >
            Go back to Login
          </Link>
        </div>
        <AuthPageCover img={bank} />
      </div>
    </>
  );
};

export default AdminRegisterPage;
