import { Routes, Route, Outlet, Navigate } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import AdminRegister from "./pages/AdminRegister";
import GoogleSuccess from "./pages/GoogleSuccess";
import ProtectedRoutes from "./utils/ProtectedRoutes";
import AccountHolderLayout from "./Layouts/AccountHolder";
import StaffLayout from "./Layouts/StaffLayout";
import AdminLayout from "./Layouts/AdminLayout";
import AccountSummary from "./pages/account-holder/AccountSummary";
import Accounts from "./pages/staff/Accounts";
import PublicRoutes from "./utils/PublicRoutes";
import FundTransferLogin from "./pages/account-holder/FundTransferLogin";
import FundTransfer from "./pages/account-holder/FundTransfer";
import { useContext } from "react";
import { BankAccountContext } from "./context/bankAccountContext";
import BillPaymentLogin from "./pages/account-holder/BillPaymentLogin";
import BillPayment from "./pages/account-holder/BillPayment";
import Profile from "./pages/account-holder/Profile";
import Transactions from "./pages/staff/Transactions";
import Users from "./pages/admin/Users";

function App() {
  const { accountId } = useContext(BankAccountContext);
  return (
    <>
      <Routes>
        <Route path="/">
          <Route element={<PublicRoutes />}>
            <Route path="/" element={<LandingPage />} />
            <Route path="login" element={<LoginPage />} />
            <Route path="register" element={<RegisterPage />} />
            <Route path="register/admin" element={<AdminRegister />} />
            <Route path="google/success" element={<GoogleSuccess />} />
          </Route>

          <Route element={<ProtectedRoutes roles={["accountholder"]} />}>
            <Route
              element={
                <AccountHolderLayout>
                  <Outlet />
                </AccountHolderLayout>
              }
            >
              <Route
                path="accountholder/accountsummary"
                element={<AccountSummary />}
              />
              <Route
                path="accountholder/fundtransfer/authenticate"
                element={
                  !accountId ? (
                    <FundTransferLogin />
                  ) : (
                    <Navigate to="/accountholder/fundtransfer" />
                  )
                }
              />
              <Route
                path="accountholder/billpayment/authenticate"
                element={
                  !accountId ? (
                    <BillPaymentLogin />
                  ) : (
                    <Navigate to="/accountholder/billpayment" />
                  )
                }
              />
              <Route
                path="accountholder/billpayment"
                element={
                  accountId ? (
                    <BillPayment />
                  ) : (
                    <Navigate to="/accountholder/billpayment/authenticate" />
                  )
                }
              />
              <Route
                path="accountholder/fundtransfer"
                element={
                  accountId ? (
                    <FundTransfer />
                  ) : (
                    <Navigate to="/accountholder/fundtransfer/authenticate" />
                  )
                }
              />
              <Route path="accountholder/profile" element={<Profile />} />
            </Route>
          </Route>
          <Route element={<ProtectedRoutes roles={["staff"]} />}>
            <Route
              element={
                <StaffLayout>
                  <Outlet />
                </StaffLayout>
              }
            >
              <Route path="staff/accounts" element={<Accounts />} />
              <Route path="staff/transactions" element={<Transactions />} />"
            </Route>
          </Route>
          <Route element={<ProtectedRoutes roles={["admin"]} />}>
            <Route
              element={
                <AdminLayout>
                  <Outlet />
                </AdminLayout>
              }
            >
              <Route path="admin/users" element={<Users />} />
              <Route path="admin/accounts" element={<Accounts />} />
              <Route path="admin/transactions" element={<Transactions />} />
            </Route>
          </Route>
        </Route>
      </Routes>
    </>
  );
}

export default App;
