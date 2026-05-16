import { Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import Home from "./pages/Home.jsx";
import ScannerDashboard from "./pages/ScannerDashboard.jsx";

const App = () => (
  <div className="min-h-screen bg-background text-white selection:bg-mint/30">
    <div className="fixed inset-0 -z-10 overflow-hidden">
      <div className="bg-blob animate-blob top-0 left-0 w-[500px] h-[500px] bg-cyber/20"></div>
      <div className="bg-blob animate-blob top-1/2 right-0 w-[600px] h-[600px] bg-mint/10" style={{ animationDelay: '2s' }}></div>
      <div className="bg-blob animate-blob bottom-0 left-1/4 w-[400px] h-[400px] bg-cyber/10" style={{ animationDelay: '4s' }}></div>
    </div>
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
