import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import ProductPage from './pages/ProductPage';
import CartPage from './pages/CartPage';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState('');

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

      <main className="mx-auto max-w-6xl px-4 py-8 md:px-8">
        <Routes>
          <Route path="/" element={<Dashboard search={search} />} />
          <Route path="/product/:id" element={<ProductPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/order-success" element={<OrderSuccessPage />} />

          {/*Busi add the checkout and order-success routes here */}
        </Routes>
      </main>
    </div>
  );
}

export default App;