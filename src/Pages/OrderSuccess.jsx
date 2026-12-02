import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function OrderSuccess() {
  const navigate = useNavigate();
  const [selectedCard, setSelectedCard] = useState("mastercard");
  const [form, setForm] = useState({
    holder: "Jane Smith",
    number: "5126-5987-2214-7621",
    expiry: "",
    cvv: "",
    isDefault: true,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleAddCard = (e) => {
    e.preventDefault();
    // Save card logic
    navigate("/checkout");
  };

  const s = {
    page: {
      minHeight: "100vh",
      background: "#F8F5F0",
      display: "flex",
      justifyContent: "center",
      padding: "40px 20px",
      fontFamily: "'Inter', system-ui, sans-serif",
    },
    container: { width: "100%", maxWidth: "560px" },
    card: {
      background: "#FFFFFF",
      borderRadius: "10px",
      padding: "24px",
      border: "1px solid #EDE8E0",
      boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
      marginBottom: "16px",
    },
    title: {
      fontSize: "13px",
      fontWeight: "700",
      letterSpacing: "1.5px",
      textTransform: "uppercase",
      color: "#1a1a1a",
      margin: "0 0 18px 0",
    },
    radioRow: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
      padding: "12px 0",
      borderBottom: "1px solid #F5F0E8",
      cursor: "pointer",
      fontSize: "13px",
      color: "#333",
    },
    radioRowLast: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
      padding: "12px 0 0 0",
      cursor: "pointer",
      fontSize: "13px",
      color: "#333",
    },
    label: {
      fontSize: "11px",
      color: "#888",
      marginBottom: "6px",
      display: "block",
      marginTop: "14px",
    },
    input: {
      width: "100%",
      padding: "12px 12px",
      borderRadius: "6px",
      border: "1px solid #EDE8E0",
      background: "#FFFEFD",
      fontSize: "13px",
      outline: "none",
      boxSizing: "border-box",
    },
    row: { display: "flex", gap: "12px" },
    checkboxWrap: {
      display: "flex",
      alignItems: "center",
      gap: "8px",
      marginTop: "16px",
      fontSize: "12px",
      color: "#555",
    },
    addBtn: {
      width: "100%",
      padding: "12px",
      background: "#1a1a1a",
      color: "white",
      borderRadius: "6px",
      border: "none",
      fontWeight: "600",
      fontSize: "13px",
      cursor: "pointer",
      marginTop: "18px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "6px",
    },
    footerRow: {
      display: "flex",
      justifyContent: "space-between",
      marginTop: "12px",
      fontSize: "11px",
      color: "#999",
    },
    backBtn: { cursor: "pointer", color: "#666", textDecoration: "none" },
    secure: {
      color: "#5FA888",
      display: "flex",
      alignItems: "center",
      gap: "4px",
    },
  };

  return (
    <div style={s.page}>
      <div style={s.container}>
        {/* SELECT A CARD */}
        <div style={s.card}>
          <h2 style={s.title}>Select A Card</h2>
          <label
            style={selectedCard === "mastercard" ? s.radioRow : s.radioRow}
            onClick={() => setSelectedCard("mastercard")}
          >
            <input
              type="radio"
              checked={selectedCard === "mastercard"}
              onChange={() => setSelectedCard("mastercard")}
            />
            💳 MasterCard ending in 4242
          </label>
          <label style={s.radioRowLast} onClick={() => setSelectedCard("visa")}>
            <input
              type="radio"
              checked={selectedCard === "visa"}
              onChange={() => setSelectedCard("visa")}
            />
            💳 VISA Debit ending in 2894
          </label>
        </div>

        {/* ADD CARD */}
        <div style={s.card}>
          <h2 style={s.title}>Add A New Card</h2>
          <form onSubmit={handleAddCard}>
            <label style={s.label}>Cardholder Name</label>
            <input
              style={s.input}
              name="holder"
              value={form.holder}
              onChange={handleChange}
              placeholder="John Maker"
            />

            <label style={s.label}>Card Number</label>
            <input
              style={s.input}
              name="number"
              value={form.number}
              onChange={handleChange}
              placeholder="5126-5987-2214-7621"
            />

            <div style={s.row}>
              <div style={{ flex: 1 }}>
                <label style={s.label}>Expiry Date</label>
                <input
                  style={s.input}
                  name="expiry"
                  value={form.expiry}
                  onChange={handleChange}
                  placeholder="MM / YYYY"
                />
              </div>
              <div style={{ width: "100px" }}>
                <label style={s.label}>CVC</label>
                <input
                  style={s.input}
                  name="cvv"
                  value={form.cvv}
                  onChange={handleChange}
                  placeholder="123"
                />
              </div>
            </div>

            <label style={s.checkboxWrap}>
              <input
                type="checkbox"
                name="isDefault"
                checked={form.isDefault}
                onChange={handleChange}
              />
              Save this as your default payment method
            </label>

            <button type="submit" style={s.addBtn}>
              💳 Add Payment Method
            </button>

            <div style={s.footerRow}>
              <span style={s.backBtn} onClick={() => navigate("/checkout")}>
                Back
              </span>
              <span style={s.secure}>🔒 Secure Connection</span>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
