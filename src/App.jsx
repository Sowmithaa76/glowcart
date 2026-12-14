import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Sidebar from "./components/layouts/sidebar";
import Topbar from "./components/layouts/topbar";

import Dashboard from "./pages/dashboard";
import Product from "./pages/product";
import Order from "./pages/order";
import Login from "./pages/login";

function AppLayout() {
  const location = useLocation();
  const isAuthPage = location.pathname === "/login";

  if (isAuthPage) {
    return (
      <Routes>
        <Route path="/login" element={<Login />} />
      </Routes>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />

      <div className="flex-1">
        <Topbar />

        <Routes>
          <Route path="/" element={<Product />} />
          <Route path="/product" element={<Product />} />
          <Route path="/order" element={<Order />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}

export default App;
