import { Outlet } from "react-router-dom";
import SaintGeorgeHeader from "../components/SaintGeorgeHeader";
import SaintGeorgeFooter from "../components/SaintGeorgeFooter";

const UserLayout = () => {
  return (
    <>
      <SaintGeorgeHeader />
      <Outlet />
      <SaintGeorgeFooter />
    </>
  );
};

export default UserLayout;
