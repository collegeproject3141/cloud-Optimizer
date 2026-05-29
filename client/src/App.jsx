import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Topology from "./pages/Topology";
import Dashboard from "./pages/Dashboard";
import Servers from "./pages/Servers";
import LoadBalancer from "./pages/LoadBalancer";
import Analytics from "./pages/Analytics";
import Prediction from "./pages/Prediction";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";


function App() {
  return (
    <BrowserRouter>
      <div
        style={{
          display: "flex"
        }}
      >
        <Sidebar />

        <div
          style={{
            flex: 1,
            padding: "30px",
            background: "#081120",
            minHeight: "100vh",
            color: "white"
          }}
        >
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/servers" element={<Servers />} />
            <Route path="/load-balancer" element={<LoadBalancer />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/prediction" element={<Prediction />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/topology" element={<Topology />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;