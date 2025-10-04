import img from "../../assets/fundtransfer.jpg";
import AccountLoginForm from "../../components/accountholder/AccountLoginForm";
import Logo from "../../components/Logo";

const FundTransferLogin = () => {
  return (
    <div>
      <Logo />
      <h1 className="text-xl font-semibold">Fund Transfer & Deposit</h1>
      <div className="flex w-full h-full justify-center">
        <AccountLoginForm />
        <div className="flex-1/2">
          <img
            className="object-contain object-center w-full h-full"
            src={img}
          />
        </div>
      </div>
    </div>
  );
};

export default FundTransferLogin;
