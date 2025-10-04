import StaffSidebar from "../components/staff/Sidebar";

const StaffLayout = ({ children }) => {
  return (
    <div className="flex p-5">
      <StaffSidebar />
      <main className="flex-5">{children}</main>
    </div>
  );
};

export default StaffLayout;
