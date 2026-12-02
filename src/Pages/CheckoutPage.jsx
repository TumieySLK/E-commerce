import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { products as allProducts } from "../data/products.js";

const DEFAULT_ADDRESS = {
  name: "Jane Smith",
  street: "14 Patterson Street",
  region: " Gauteng, Springs, 1559",
  country: "South Africas",
};

const DEFAULT_PAYMENT = {
  card: "Mastercard ending in 1252",
  gift: "R 53.21 gift card balance",
  billing: "Billing address same as Shipping Address",
};

const s = {
  page: {
    minHeight: "100vh",
    background: "#F8F5F0",
    padding: "32px",
    maxWidth: "1280px",
    margin: "0 auto",
    fontFamily: "'Inter', system-ui, sans-serif",
    color: "#1a1a1a",
  },
  mainWrap: { display: "flex", gap: "24px", alignItems: "flex-start" },
  leftCol: { flex: 1, display: "flex", flexDirection: "column", gap: "16px" },
  card: {
    background: "#FFFFFF",
    borderRadius: "8px",
    padding: "24px",
    border: "1px solid #EDE8E0",
    boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
  },
  cardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "16px",
  },
  cardTitle: {
    fontSize: "13px",
    fontWeight: "700",
    letterSpacing: "1.5px",
    textTransform: "uppercase",
    margin: 0,
    color: "#222",
  },
  bagTitle: {
    fontSize: "13px",
    fontWeight: "700",
    letterSpacing: "1.5px",
    textTransform: "uppercase",
    margin: "0 0 20px 0",
    color: "#222",
  },
  changeBtn: {
    border: "1px solid #222",
    background: "white",
    borderRadius: "20px",
    padding: "6px 18px",
    fontSize: "12px",
    cursor: "pointer",
    fontWeight: "600",
    color: "#222",
  },
  addressText: {
    margin: "3px 0",
    fontSize: "14px",
    color: "#444",
    lineHeight: "1.6",
  },
  payRow: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    margin: "8px 0",
    fontSize: "13px",
    color: "#444",
  },
  itemRow: {
    display: "flex",
    gap: "20px",
    padding: "24px 0",
    borderTop: "1px solid #F0EBE3",
    alignItems: "flex-start",
  },
  itemImg: {
    width: "90px",
    height: "90px",
    objectFit: "contain",
    background: "#FBF8F5",
    borderRadius: "6px",
    padding: "6px",
  },
  summary: {
    width: "320px",
    background: "#FFFFFF",
    borderRadius: "8px",
    padding: "24px",
    border: "1px solid #EDE8E0",
    position: "sticky",
    top: "20px",
  },
  sumTitle: {
    fontSize: "13px",
    fontWeight: "700",
    letterSpacing: "1px",
    textTransform: "uppercase",
    marginBottom: "20px",
  },
  sumRow: {
    display: "flex",
    justifyContent: "space-between",
    margin: "10px 0",
    fontSize: "14px",
    color: "#555",
  },
  totalRow: {
    display: "flex",
    justifyContent: "space-between",
    margin: "16px 0 0 0",
    paddingTop: "16px",
    borderTop: "1px solid #EDE8E0",
    fontWeight: "700",
    color: "#8B4513",
    fontSize: "16px",
  },
  placeBtn: {
    width: "100%",
    padding: "14px",
    background: "#1a1a1a",
    color: "white",
    borderRadius: "6px",
    border: "none",
    marginTop: "20px",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "14px",
  },
  continueBtn: {
    width: "100%",
    padding: "14px",
    background: "white",
    color: "#1a1a1a",
    border: "1px solid #EDE8E0",
    borderRadius: "6px",
    marginTop: "10px",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "14px",
  },
  qtyBtn: {
    border: "1px solid #EDE8E0",
    background: "white",
    cursor: "pointer",
    width: "28px",
    height: "28px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
};

const money = (n) => `R ${Number(n || 0).toFixed(2)}`;

export default function CheckoutPage({ bagItems, setBagItems }) {
  const navigate = useNavigate();
  const items = bagItems || [];
  const [address] = useState(DEFAULT_ADDRESS);
  const [payment] = useState(DEFAULT_PAYMENT);

  const qty = (item) => item.qty || item.quantity || 1;

  const increaseQty = (id) => {
    setBagItems(
      items.map((i) => (i.id === id ? { ...i, qty: qty(i) + 1 } : i)),
    );
  };
  const decreaseQty = (id) => {
    setBagItems(
      items.map((i) =>
        i.id === id && qty(i) > 1 ? { ...i, qty: qty(i) - 1 } : i,
      ),
    );
  };
  const removeItem = (id) => setBagItems(items.filter((i) => i.id !== id));

  const changeQty = (item, delta) => {
    if (delta === 1) increaseQty(item.id);
    else {
      if (qty(item) <= 1) removeItem(item.id);
      else decreaseQty(item.id);
    }
  };

  const subtotal = items.reduce((sum, it) => {
    const real = allProducts.find((p) => String(p.id) === String(it.id)) || it;
    return sum + (real.price || 0) * qty(it);
  }, 0);

  const itemsTotal = subtotal;
  const shipping = 69.0;
  const vat = subtotal * 0.15;
  const total = subtotal + shipping + vat;

  const goToAddAddress = () => {
    navigate("/add-address");
  };

  return (
    <div style={s.page}>
      <div style={s.mainWrap}>
        <div style={s.leftCol}>
          <div style={s.card}>
            <div style={s.cardHeader}>
              <h2 style={s.cardTitle}>Shipping Address</h2>
              <button style={s.changeBtn} onClick={goToAddAddress}>
                Change
              </button>
            </div>
            <p style={s.addressText}>{address.name}</p>
            <p style={s.addressText}>{address.street}</p>
            <p style={s.addressText}>{address.region}</p>
            <p style={s.addressText}>{address.country}</p>
          </div>

          <div style={s.card}>
            <div style={s.cardHeader}>
              <h2 style={s.cardTitle}>Payment Method</h2>
              <button
                style={s.changeBtn}
                onClick={() => navigate("/order-success")}
              >
                Change
              </button>
            </div>
            <div style={s.payRow}>💳 {payment.card}</div>
            <div style={s.payRow}>🎁 {payment.gift}</div>
            <div style={s.payRow}>☑ {payment.billing}</div>
          </div>

          <div style={s.card}>
            <h2 style={s.bagTitle}>Review Your Bag</h2>
            {items.length === 0 ? (
              <p>
                Your bag is empty.{" "}
                <span
                  style={{ cursor: "pointer", textDecoration: "underline" }}
                  onClick={() => navigate("/")}
                >
                  Go to Shop
                </span>
              </p>
            ) : (
              items.map((item) => {
                const real =
                  allProducts.find((p) => String(p.id) === String(item.id)) ||
                  item;
                return (
                  <div key={real.id} style={s.itemRow}>
                    <img
                      src={real.image || real.img}
                      alt={real.name}
                      style={s.itemImg}
                      onError={(e) => {
                        e.target.src = "https://via.placeholder.com/90";
                      }}
                    />
                    <div style={{ flex: 1 }}>
                      <h4
                        style={{
                          margin: "0 0 4px 0",
                          fontSize: "14px",
                          fontWeight: "600",
                        }}
                      >
                        {real.name}
                      </h4>
                      <p
                        style={{
                          margin: "0 0 8px 0",
                          fontSize: "12px",
                          color: "#888",
                        }}
                      >
                        {real.color || "White Gold"}
                      </p>
                      <p
                        style={{
                          margin: "0 0 8px 0",
                          fontSize: "13px",
                          fontWeight: "600",
                        }}
                      >
                        {money(real.price)} x {qty(item)}
                      </p>
                    </div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                      }}
                    >
                      <button
                        style={s.qtyBtn}
                        onClick={() => changeQty(item, -1)}
                      >
                        −
                      </button>
                      <span
                        style={{
                          fontSize: "14px",
                          minWidth: "16px",
                          textAlign: "center",
                        }}
                      >
                        {qty(item)}
                      </span>
                      <button
                        style={s.qtyBtn}
                        onClick={() => changeQty(item, 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        <div style={s.summary}>
          <h3 style={s.sumTitle}>Order Summary</h3>
          <div style={s.sumRow}>
            <span>Items:</span>
            <span>{money(itemsTotal)}</span>
          </div>
          <div style={s.sumRow}>
            <span>Shipping:</span>
            <span>{money(shipping)}</span>
          </div>
          <div style={s.sumRow}>
            <span>Estimated VAT (15%):</span>
            <span>{money(vat)}</span>
          </div>
          <div style={s.sumRow}>
            <span>Gift Card:</span>
            <span>R 0.00</span>
          </div>
          <div style={s.totalRow}>
            <span>Order Total:</span>
            <span>{money(total)}</span>
          </div>
          <button style={s.placeBtn} onClick={() => navigate("/order-success")}>
            Place your order
          </button>
          <button style={s.continueBtn} onClick={() => navigate("/")}>
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
}
