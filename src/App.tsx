import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import LoginPage from './pages/LoginPage'
import OverviewPage from './pages/OverviewPage'
import MainLayout from './components/layout/MainLayout'
import IncomingReportsPage from './pages/IncomingReportsPage'
import ReportsHistoryPage from './pages/ReportsHistoryPage'
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<LoginPage />} />
        <Route element={<MainLayout />}>
          <Route path="/overview" element={<OverviewPage />} />
          <Route path="/incoming-reports" element={<IncomingReportsPage />} />
          <Route path="/reports-history" element={<ReportsHistoryPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App