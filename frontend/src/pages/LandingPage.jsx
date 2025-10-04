import bank from "../assets/bank1.jpg";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

const LandingPage = () => {
  return (
    <>
      <Navbar />
      <div className="flex justify-center w-full p-10">
        <div className="flex-1">
          <img src={bank} alt="bank" />
        </div>
        <div className="flex-1 flex justify-center items-center flex-col gap-5">
          <p className="text-2xl font-medium">
            THRIVE: Doing More For Our Customers Through Digitalization
          </p>
          <Link
            to={"/register"}
            className="py-3 px-6 bg-red-500 hover:shadow-2xl hover:shadow-gray-400 rounded-md text-white cursor-pointer"
          >
            Get Started
          </Link>
        </div>
      </div>
    </>
  );
};

export default LandingPage;
