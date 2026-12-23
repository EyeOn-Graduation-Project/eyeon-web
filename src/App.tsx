import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import LoginPage from './pages/LoginPage'
import OverviewPage from './pages/OverviewPage'
import MainLayout from './components/layout/MainLayout'
import ProtectedRoute from './components/auth/ProtectedRoute'
import ErrorBoundary from './components/ErrorBoundary'
import IncomingReportsPage from './pages/IncomingReportsPage'
import ReportsHistoryPage from './pages/ReportsHistoryPage'
import ReportDetailsPage from './pages/ReportDetailsPage'
import NotFoundPage from './pages/NotFoundPage'

function App() {
  return (
    <ErrorBoundary>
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
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </ErrorBoundary>
  )
}

export default App