// src/pages/CheckoutPage.jsx
// Everything (shipping, payment, bag, order summary, back button) lives in this one file.
import { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

/*
  Figma numbers used here
  Content-Frame : vertical flow, width 871px, gap 24px, left 102px, top 56px
  Total-Summary : width 243px
  Gap between content frame and summary ≈ 102px
  Back button   : right-aligned under the summary (width 111)
*/

// Fallback data copied from the Figma design.
// Swap these for your own selectors, e.g.
//   const address = useSelector(selectAddress);
//   const payment = useSelector(selectPayment);
const DEFAULT_ADDRESS = {
  name: "Jane Smith",
  street: "14 Patterson Street",
  region: "Gauteng",
  country: "South Africa",
};

const DEFAULT_PAYMENT = {
  card: "Mastercard ending in 1252",
  giftCardBalance: 53.21,
  billingSame: true,
};

const SAMPLE_ITEMS = [
  {
    id: 1,
    name: "Midnight Halo Ring",
    color: "Rose Gold",
    description:
      "A bold centre stone surrounded by tiny sparkling diamonds on a rose gold band. Made for special nights.",
    rating: 4.9,
    price: 19999.0,
    quantity: 1,
    image: "/assets/midnight-halo-ring.png",
  },
  {
    id: 2,
    name: "Pearl & Gold Bracelet Stack",
    color: "18k Yellow Gold",
    description:
      "Get the full stack for R7 299. Gold chains, a pearl strand and a little flower charm that look lovely together.",
    rating: 4.6,
    price: 7299.0,
    quantity: 1,
    image: "/assets/pearl-gold-bracelet-stack.png",
  },
];

const money = (n) =>
  "R " +
  n.toLocaleString("en-ZA", {
    style: "currency",
    currency: "ZAR",
    minimumFractionDigits: 2,
  });

function Stars({ rating }) {
  return (
    <span style={s.stars} aria-label={`${rating} out of 5`}>
      {[1, 2, 3, 4, 5].map((n) =>
        rating >= n ? "★" : rating >= n - 0.5 ? "⯪" : "☆",
      )}
      <span style={s.ratingText}>{rating}/5</span>
    </span>
  );
}

export default function CheckoutPage() {
  const navigate = useNavigate();

  // Cart items from Redux (state.cart.items); falls back to the Figma sample items.
  const storeItems = useSelector((state) => state.cart?.items);
  const items = storeItems && storeItems.length ? storeItems : SAMPLE_ITEMS;

  const address = DEFAULT_ADDRESS;
  const payment = DEFAULT_PAYMENT;

  // Local quantity tweaks for the - / + buttons
  const [qtyById, setQtyById] = useState({});
  const qty = (item) => qtyById[item.id] ?? item.quantity ?? 1;
  const changeQty = (item, delta) =>
    setQtyById((prev) => ({
      ...prev,
      [item.id]: Math.max(1, qty(item) + delta),
    }));

  const itemsTotal = items.reduce((sum, i) => sum + i.price * qty(i), 0);
  const shipping = 120.87;
  const gst = itemsTotal * 0.13;
  const giftCard = 0;
  const orderTotal = itemsTotal + shipping + gst - giftCard;

  return (
    <div style={s.page}>
      <div style={s.layout}>
        {/* ---------- Content frame (871px, 24px gap) ---------- */}
        <main style={s.contentFrame}>
          {/* Shipping address */}
          <section style={s.card}>
            <div style={s.cardRow}>
              <div>
                <h2 style={s.heading}>SHIPPING ADDRESS</h2>
                <div style={s.addressLines}>
                  <p style={s.line}>{address.name}</p>
                  <p style={s.line}>{address.street}</p>
                  <p style={s.line}>{address.region}</p>
                  <p style={s.line}>{address.country}</p>
                </div>
              </div>
              <button
                style={s.changeBtn}
                onClick={() => navigate("/checkout/address")}
              >
                Change
              </button>
            </div>
          </section>

          {/* Payment method */}
          <section style={s.card}>
            <div style={s.cardRow}>
              <div>
                <h2 style={s.heading}>PAYMENT METHOD</h2>
                <p style={s.line}>💳 {payment.card}</p>
                <p style={s.line}>
                  🎁 {money(payment.giftCardBalance)} gift card balance
                </p>
                {payment.billingSame && (
                  <p style={s.line}>
                    ☑ Billing address same as Shipping Address
                  </p>
                )}
              </div>
              <button
                style={s.changeBtn}
                onClick={() => navigate("/checkout/payment")}
              >
                Change
              </button>
            </div>
          </section>

          {/* Review your bag */}
          <section style={s.card}>
            <h2 style={s.heading}>REVIEW YOUR BAG</h2>
            {items.map((item, index) => (
              <div
                key={item.id}
                style={{
                  ...s.bagItem,
                  borderTop: index === 0 ? "none" : "1px solid #e3e3ea",
                }}
              >
                <img src={item.image} alt={item.name} style={s.itemImage} />
                <div style={s.itemInfo}>
                  <h3 style={s.itemName}>{item.name}</h3>
                  {item.color && <p style={s.itemColor}>{item.color}</p>}
                  {item.description && (
                    <p style={s.itemDesc}>{item.description}</p>
                  )}
                  {item.rating != null && <Stars rating={item.rating} />}
                  <p style={s.itemPrice}>
                    {money(item.price)} x {qty(item)}
                  </p>
                </div>
                <div style={s.qtyBox}>
                  <button
                    style={s.qtyBtn}
                    onClick={() => changeQty(item, -1)}
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span style={s.qtyValue}>{qty(item)}</span>
                  <button
                    style={s.qtyBtn}
                    onClick={() => changeQty(item, 1)}
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
              </div>
            ))}
          </section>
        </main>

        {/* ---------- Order summary (243px) + back button underneath ---------- */}
        <aside style={s.sideColumn}>
          <div style={s.summary}>
            <h2 style={s.summaryTitle}>Order Summary</h2>
            <div style={s.summaryRow}>
              <span>Items:</span>
              <span>{money(itemsTotal)}</span>
            </div>
            <div style={s.summaryRow}>
              <span>Shipping:</span>
              <span>{money(shipping)}</span>
            </div>
            <div style={s.summaryRow}>
              <span>Estimated GST:</span>
              <span>{money(gst)}</span>
            </div>
            <div style={s.summaryRow}>
              <span>Gift Card:</span>
              <span>{money(giftCard)}</span>
            </div>
            <hr style={s.rule} />
            <div style={s.totalRow}>
              <span>Order Total:</span>
              <span>{money(orderTotal)}</span>
            </div>
            <button
              style={s.placeOrder}
              onClick={() => navigate("/order-success")}
            >
              Place your order
            </button>
          </div>

          <button style={s.backBtn} onClick={() => navigate(-1)}>
            <span aria-hidden="true">‹</span> Back
          </button>
        </aside>
      </div>
    </div>
  );
}

/* ---------- Styles (kept in this file so the page is self-contained) ---------- */
const s = {
  page: {
    minHeight: "100vh",
    background: "#f3f3fa",
    padding: "56px 0 56px 102px",
    boxSizing: "border-box",
    fontFamily: "'Inter', system-ui, sans-serif",
    color: "#1c1c28",
  },
  layout: { display: "flex", alignItems: "flex-start", gap: 102 },

  contentFrame: {
    width: 871,
    display: "flex",
    flexDirection: "column",
    gap: 24,
  },
  card: {
    background: "#fff",
    borderRadius: 8,
    padding: "24px 28px",
    boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
  },
  cardRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  heading: {
    margin: "0 0 16px",
    fontSize: 22,
    letterSpacing: "0.18em",
    fontWeight: 600,
  },
  addressLines: { display: "flex", flexDirection: "column" },
  line: { margin: "0 0 6px", fontSize: 14 },
  changeBtn: {
    padding: "6px 18px",
    background: "#fff",
    border: "1.5px solid #4a5fc1",
    borderRadius: 6,
    color: "#1c1c28",
    fontSize: 13,
    cursor: "pointer",
  },

  bagItem: {
    display: "flex",
    alignItems: "center",
    gap: 32,
    padding: "24px 0",
  },
  itemImage: { width: 160, height: 120, objectFit: "contain" },
  itemInfo: { flex: 1 },
  itemName: { margin: "0 0 4px", fontSize: 22, fontWeight: 500 },
  itemColor: { margin: "0 0 8px", fontSize: 13, color: "#8a8a99" },
  itemDesc: { margin: "0 0 8px", fontSize: 13 },
  stars: { fontSize: 16, color: "#2a2a35" },
  ratingText: { marginLeft: 10, fontSize: 12, color: "#4a5fc1" },
  itemPrice: { margin: "10px 0 0", fontSize: 14, color: "#555" },
  qtyBox: { display: "flex", alignItems: "center", gap: 14 },
  qtyBtn: {
    border: "none",
    background: "transparent",
    fontSize: 18,
    cursor: "pointer",
    color: "#4a5fc1",
  },
  qtyValue: { minWidth: 16, textAlign: "center", fontSize: 14 },

  sideColumn: {
    width: 243,
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
    gap: 24,
  },
  summary: {
    width: "100%",
    boxSizing: "border-box",
    background: "#fff",
    borderRadius: 8,
    padding: 20,
    boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
  },
  summaryTitle: { margin: "0 0 16px", fontSize: 18, fontWeight: 600 },
  summaryRow: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: 13,
    marginBottom: 12,
  },
  rule: { border: "none", borderTop: "1px solid #e3e3ea", margin: "12px 0" },
  totalRow: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: 15,
    fontWeight: 700,
    color: "#c8203c",
    marginBottom: 20,
  },
  placeOrder: {
    width: "100%",
    padding: "12px 0",
    background: "#1d1d2b",
    color: "#fff",
    border: "none",
    borderRadius: 6,
    fontSize: 13,
    cursor: "pointer",
  },
  backBtn: {
    width: 111,
    padding: "10px 0",
    background: "#fff",
    border: "1.5px solid #4a5fc1",
    borderRadius: 6,
    fontSize: 13,
    cursor: "pointer",
  },
};
