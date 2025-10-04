import { useContext } from "react";
import { UserContext } from "../../context/UserContext";
import Logo from "../../components/Logo";

const Profile = () => {
  const { currentUser } = useContext(UserContext);
  return (
    <div>
      <Logo />
    </div>
  );
};

export default Profile;
