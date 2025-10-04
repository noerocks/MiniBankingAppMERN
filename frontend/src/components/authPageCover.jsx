import { Link } from "react-router-dom";

const AuthPageCover = ({ img }) => {
  return (
    <>
      <div className="flex-1/2 h-[80%]">
        <nav className="flex justify-end gap-10 p-5">
          <Link to={"/"} className="hover:underline">
            Home
          </Link>
          <p>Contact Us</p>
          <p>Privacy Policy</p>
        </nav>
        <div className="w-full h-full mt-20">
          <img
            src={img}
            alt="bank"
            className="object-contain object-center w-full h-full"
          />
        </div>
      </div>
    </>
  );
};

export default AuthPageCover;
