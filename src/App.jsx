
import React from 'react'
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from 'react-router-dom'

// User Components
import Login from './components/Login/Login'
import DashboardLayout from './components/Dashboard/DashboardLayout'
import AccountsLayout from './components/Accounts/AccountsLayout'
import FundTransferLayout from './components/FundTransfer/FundTransferLayout'
import BillPaymentsLayout from './components/BillPayments/BillPaymentLayout'
import CardsPageLayout from './components/Cards/CardsPageLayout'
import ProfileLayout from './components/Profile/ProfileLayout'
import TransactionsLayout from './components/Transactions/TransactionsLayout'
import Register from './components/Register/Register'
import VerifyEmail from './components/EmailVerification/VerifyEmail'
import CreateAccountLayout from "./components/CreateAccounts/CreateAccountLayout"
import VerifyContactChange from './components/Profile/VerifyContactChange'

// Admin Components
import AdminDashboard from './components/Admin/Dashboard/AdminDashboard'

// Authentication
import { AuthProvider } from "./context/AuthContext"
import ProtectedRoute from "./components/ProctedRoute"
import AdminProtectedRoute from "./components/Admin/AdminProtectedRoute"
import PublicRoute from './components/PublicRoute'
import AccountRequestsPage from './components/Admin/AccountRequests/AccountRequestsPage'
import ManageUsersPage from './components/Admin/ManageUsers/ManageUsersPage'
import LedgerEntriesPage from './components/Admin/LedgerEntries/LedgerEntriesPage'
import ManageAccountsPage from './components/Admin/ManageAccounts/ManageAccountsPage'
import ManageCardsPage from './components/Admin/ManageCards/ManageCardsPage'
import SettingsPage from './components/Admin/Settings/SettingsPage'
import CashDepositPage from './components/Admin/CashDeposit/CashDepositPage'
import ForgotPassword from './components/ForgotPassword/ForgotPassword'
import ResetPassword from './components/ResetPassword/ResetPassword'


const App = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <div className='bg-[#f4f7fc] min-h-screen'>

          <Routes>

            {/* Initial Route */}
            <Route
              path='/'
              element={
                <Navigate
                  to="/login"
                  replace
                />
              }
            />



            {/* Public Routes */}
            <Route element={<PublicRoute />}>
              <Route
                path='/login'
                element={<Login />}
              />

              <Route
                path='/forgot-password'
                element={<ForgotPassword />}
              />

              <Route
                path='/reset-password'
                element={<ResetPassword />}
              />
            </Route>

            <Route path='/register' element={<Register />} />
            <Route path='/verify-email' element={<VerifyEmail />} />

            {/* User Protected Routes */}
            <Route element={<ProtectedRoute />}>

              <Route path='/dashboard' element={<DashboardLayout />} />
              <Route path='/accounts' element={<AccountsLayout />} />
              <Route path='/transactions' element={<TransactionsLayout />} />
              <Route path='/transfer' element={<FundTransferLayout />} />
              <Route path='/cards' element={<CardsPageLayout />} />
              <Route path='/bill-payments' element={<BillPaymentsLayout />} />
              <Route path='/setting&profile' element={<ProfileLayout />} />

              <Route
                path="/profile/verify-contact-change"
                element={<VerifyContactChange />}
              />

              <Route
                path='/create-account'
                element={<CreateAccountLayout />}
              />

            </Route>

            {/* Admin Protected Routes */}
            <Route element={<AdminProtectedRoute />}>

              <Route
                path='/admin/dashboard'
                element={<AdminDashboard />}
              />

              <Route
                path='/admin/account-requests'
                element={<AccountRequestsPage />}
              />

              <Route
                path='/admin/cash-deposit'
                element={<CashDepositPage />}
              />

              <Route
                path='/admin/manage-users'
                element={<ManageUsersPage />}
              />

              <Route
                path="/admin/ledger-entries"
                element={<LedgerEntriesPage />}
              />

              <Route
                path="/admin/manage-accounts"
                element={<ManageAccountsPage />}
              />

              <Route
                path='/admin/manage-cards'
                element={<ManageCardsPage />}
              />

              <Route
                path='/admin/settings'
                element={<SettingsPage />}
              />

            </Route>

          </Routes>

        </div>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
