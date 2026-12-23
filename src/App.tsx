import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import LoginPage from './pages/LoginPage'
import OverviewPage from './pages/OverviewPage'
import MainLayout from './components/layout/MainLayout'
import ProtectedRoute from './components/auth/ProtectedRoute'
import IncomingReportsPage from './pages/IncomingReportsPage'
import ReportsHistoryPage from './pages/ReportsHistoryPage'
import ReportDetailsPage from './pages/ReportDetailsPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<LoginPage />} />
        <Route element={<ProtectedRoute />}>
          <Route element={<MainLayout />}>
            <Route path="/overview" element={<OverviewPage />} />
            <Route path="/incoming-reports" element={<IncomingReportsPage />} />
            <Route path="/incoming-reports/:id" element={<ReportDetailsPage />} />
            <Route path="/reports-history" element={<ReportsHistoryPage />} />
            <Route path="/reports-history/:id" element={<ReportDetailsPage />} />
          </Route>
        </Route>
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App