import { Landmark } from "lucide-react";

const Logo = () => {
  return (
    <div className="flex gap-2 items-center mb-5">
      <Landmark color="#dcb91c" size={40} />
      <h1 className="font-bold text-3xl text-red-500">BankSecure</h1>
    </div>
  );
};

export default Logo;
