import React, { useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import Navbar from "./components/navbar";
import Sidebar from "./components/sidebar";
import Dashboard from "./pages/dashboard";
import ProductPage from "./pages/productpage";
import CartPage from "./pages/cartpage";
import OrderSuccess from "./pages/ordersuccess";
import CheckoutPage from "./pages/checkoutpage";
import AddAddress from "./pages/addaddress";
import BagPanel from "./components/bagpanel";
import { products } from "./data/products.js";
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

  // totals for the phone bag bar
  let totalQty = 0;
  let totalPrice = 0;
  bagItems.forEach(function (item) {
    totalQty = totalQty + item.qty;
    totalPrice = totalPrice + item.price * item.qty;
  });

  return (
    <div className="min-h-screen bg-amber-50 text-stone-900">
      <Navbar
        search={search}
        setSearch={setSearch}
        openSidebar={() => {
          setSidebarOpen(true);
        }}
      />
      <Sidebar
        open={sidebarOpen}
        onOpen={() => setSidebarOpen(true)}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="pl-0 pb-20 md:pb-0">
        <Routes>
          <Route
            path="/"
            element={
              <Dashboard
                products={products}
                search={search}
                addToBag={addToBag}
                bagItems={bagItems}
              />
            }
          />
          <Route
            path="/product/:id"
            element={<ProductPage addToBag={addToBag} bagItems={bagItems} />}
          />
          <Route
            path="/cart"
            element={<CartPage bagItems={bagItems} setBagItems={setBagItems} />}
          />
          /{" "}
          <Route
            path="/checkout"
            element={
              <CheckoutPage bagItems={bagItems} setBagItems={setBagItems} />
            }
          />
          <Route path="/add-address" element={<AddAddress />} />
          <Route path="/order-success" element={<OrderSuccess />} />
        </Routes>
      </main>

      {/* Bag bar: only shows on phones */}
      <div className="fixed bottom-0 left-0 right-0 z-30 grid grid-cols-[1fr_auto] items-center gap-3 bg-stone-900 px-4 py-3 text-amber-400 md:hidden">
        <span>
          👜 {totalQty} items · R {totalPrice.toFixed(2)}
        </span>
        <Link
          to="/cart"
          className="rounded-xl bg-amber-500 px-4 py-2 font-semibold text-stone-900"
        >
          View Bag
        </Link>
      </div>
    </div>
  );
}

export default App;
