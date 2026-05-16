import { Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import Home from "./pages/Home.jsx";
import ScannerDashboard from "./pages/ScannerDashboard.jsx";

const App = () => (
  <div className="min-h-screen bg-ink text-white">
    <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(48,227,179,0.18),transparent_34%),radial-gradient(circle_at_80%_20%,rgba(249,199,79,0.12),transparent_26%),linear-gradient(135deg,#070A12_0%,#121827_50%,#090D16_100%)]" />
    <Navbar />
    <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/scanner" element={<ScannerDashboard />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </main>
  </div>
);

export default App;
