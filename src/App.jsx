import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import { products } from "./data/products";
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
  const [bagItems, setBagItems] = useState([]);

  const addToBag = (product) => {
    setBagItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item,
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  return (
    <div className="min-h-screen bg-amber-50 text-stone-900">
      <Navbar
        search={search}
        setSearch={setSearch}
        openSidebar={() => {
          setSidebarOpen(true);
        }}
      />
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <Routes>
        <Route
          path="/"
          element={
            <Dashboard
              products={products}
              search={search}
              addToBag={addToBag}
            />
          }
        />
        <Route
          path="/product/:id"
          element={<ProductPage addToBag={addToBag} />}
        />
        <Route
          path="/cart"
          element={<CartPage bagItems={bagItems} setBagItems={setBagItems} />}
        />
        <Route
          path="/checkout"
          element={<CheckoutPage bagItems={bagItems} />}
        />
        <Route path="/add-address" element={<AddAddress />} />
        <Route path="/order-success" element={<OrderSuccess />} />
      </Routes>
    </div>
  );
}

export default App;
