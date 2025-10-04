import AdminSidebar from "../components/admin/Sidebar";

const AdminLayout = ({ children }) => {
  return (
    <div className="flex p-5">
      <AdminSidebar />
      <main className="flex-5">{children}</main>
    </div>
  );
};

export default AdminLayout;
