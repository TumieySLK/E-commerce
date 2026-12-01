import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Dashboard from "./Pages/Dashboard";
import ProductPage from "./Pages/ProductPage";
import CartPage from "./Pages/CartPage";
import OrderSuccess from "./Pages/OrderSuccess";
import CheckoutPage from "./Pages/CheckoutPage";
import AddAddress from "./Pages/AddAddress";

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState("");

  return (
    <div className="min-h-screen bg-amber-50 text-stone-900">
      <Navbar
        search={search}
        setSearch={setSearch}
        openSidebar={function () {
          setSidebarOpen(true);
        }}
      />

      <Sidebar
        open={sidebarOpen}
        close={function () {
          setSidebarOpen(false);
        }}
      />
      <div className="flex min-h-screen bg-[#f5f1eb]">
        <Sidebar />
        <Dashboard search={search} addToBag={addToBag} />
        <Bag /> {/* Right side panel like Figma */}
      </div>

      <main className="mx-auto max-w-6xl px-4 py-8 md:px-8">
        <Routes>
          <Route path="/" element={<Dashboard search={search} />} />
          <Route path="/product/:id" element={<ProductPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/order-success" element={<OrderSuccess />} />
          <Route path="/add-address" element={<AddAddress />} />

          {/*Busi add the checkout and order-success routes here */}
        </Routes>
      </main>
    </div>
  );
}

export default App;
