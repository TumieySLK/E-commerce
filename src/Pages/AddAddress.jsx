import { useState } from "react";
import { useNavigate } from "react-router-dom";

const initialForm = {
  fullName: "",
  phone: "",
  street: "14 Patterson Street",
  region: "Gauteng",
  city: "Soweto",
  country: "South Africa",
  addressLabel: "Home",
  isDefault: false,
};

export default function AddAddress() {
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const validate = () => {
    const errs = {};
    if (!form.fullName) errs.fullName = "Full name required";
    if (!form.phone) errs.phone = "Phone required";
    if (!form.street) errs.street = "Street required";
    if (!form.city) errs.city = "City required";
    setError(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    // Save address logic here
    navigate("/checkout");
  };

  // THEME MATCHING YOUR DASHBOARD - BEIGE / WHITE / BLACK
  const s = {
    page: {
      minHeight: "100vh",
      background: "#F8F5F0", // Dashboard beige
      padding: "24px",
      display: "flex",
      justifyContent: "center",
      fontFamily: "'Inter', system-ui, sans-serif",
    },
    card: {
      background: "#FFFFFF",
      borderRadius: "12px",
      padding: "32px",
      width: "100%",
      maxWidth: "520px",
      border: "1px solid #EDE8E0",
      boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
      height: "fit-content",
    },
    title: {
      fontSize: "20px",
      fontWeight: "700",
      marginBottom: "4px",
      color: "#1a1a1a",
    },
    subtitle: { fontSize: "13px", color: "#888", marginBottom: "24px" },
    label: {
      fontSize: "12px",
      fontWeight: "600",
      letterSpacing: "0.5px",
      textTransform: "uppercase",
      color: "#333",
      marginBottom: "6px",
      display: "block",
    },
    input: {
      width: "100%",
      padding: "12px 14px",
      borderRadius: "8px",
      border: "1px solid #EDE8E0",
      background: "#FFFEFD",
      fontSize: "14px",
      outline: "none",
      marginBottom: "16px",
      boxSizing: "border-box",
    },
    inputError: { border: "1px solid #c44" },
    row: { display: "flex", gap: "12px" },
    col: { flex: 1 },
    checkboxWrap: {
      display: "flex",
      alignItems: "center",
      gap: "8px",
      margin: "16px 0",
      fontSize: "13px",
      color: "#555",
    },
    saveBtn: {
      width: "100%",
      padding: "14px",
      background: "#1a1a1a",
      color: "white",
      borderRadius: "8px",
      border: "none",
      fontWeight: "600",
      cursor: "pointer",
      marginTop: "12px",
    },
    cancelBtn: {
      width: "100%",
      padding: "12px",
      background: "white",
      color: "#1a1a1a",
      borderRadius: "8px",
      border: "1px solid #EDE8E0",
      fontWeight: "600",
      cursor: "pointer",
      marginTop: "10px",
    },
    errorText: {
      fontSize: "11px",
      color: "#c44",
      marginTop: "-12px",
      marginBottom: "12px",
    },
  };

  return (
    <div style={s.page}>
      <div style={s.card}>
        <h2 style={s.title}>Add New Address</h2>
        <p style={s.subtitle}>Add a new shipping address for your orders</p>

        <form onSubmit={handleSubmit}>
          <label style={s.label}>Full Name</label>
          <input
            style={{ ...s.input, ...(error.fullName ? s.inputError : {}) }}
            name="fullName"
            value={form.fullName}
            onChange={handleChange}
            placeholder="John Maker"
          />
          {error.fullName && <p style={s.errorText}>{error.fullName}</p>}

          <label style={s.label}>Phone Number</label>
          <input
            style={{ ...s.input, ...(error.phone ? s.inputError : {}) }}
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="082 123 4567"
          />
          {error.phone && <p style={s.errorText}>{error.phone}</p>}

          <label style={s.label}>Street Address</label>
          <input
            style={{ ...s.input, ...(error.street ? s.inputError : {}) }}
            name="street"
            value={form.street}
            onChange={handleChange}
            placeholder="14 Patterson Street"
          />
          {error.street && <p style={s.errorText}>{error.street}</p>}

          <div style={s.row}>
            <div style={s.col}>
              <label style={s.label}>City</label>
              <input
                style={s.input}
                name="city"
                value={form.city}
                onChange={handleChange}
                placeholder="Soweto"
              />
            </div>
            <div style={s.col}>
              <label style={s.label}>Region</label>
              <input
                style={s.input}
                name="region"
                value={form.region}
                onChange={handleChange}
                placeholder="Gauteng"
              />
            </div>
          </div>

          <label style={s.label}>Country</label>
          <input
            style={s.input}
            name="country"
            value={form.country}
            onChange={handleChange}
            placeholder="South Africa"
          />

          <label style={s.label}>Address Label</label>
          <div style={s.row}>
            <label style={{ ...s.checkboxWrap, margin: "0 12px 16px 0" }}>
              <input
                type="radio"
                name="addressLabel"
                value="Home"
                checked={form.addressLabel === "Home"}
                onChange={handleChange}
              />{" "}
              Home
            </label>
            <label style={{ ...s.checkboxWrap, margin: "0 12px 16px 0" }}>
              <input
                type="radio"
                name="addressLabel"
                value="Work"
                checked={form.addressLabel === "Work"}
                onChange={handleChange}
              />{" "}
              Work
            </label>
          </div>

          <label style={s.checkboxWrap}>
            <input
              type="checkbox"
              name="isDefault"
              checked={form.isDefault}
              onChange={handleChange}
            />
            Make this your default address
          </label>

          <button type="submit" style={s.saveBtn}>
            Save Address
          </button>
          <button
            type="button"
            style={s.cancelBtn}
            onClick={() => navigate("/checkout")}
          >
            Cancel & Return to Checkout
          </button>

          <p
            style={{
              fontSize: "11px",
              color: "#999",
              textAlign: "center",
              marginTop: "16px",
            }}
          >
            🔒 Secure Connection
          </p>
        </form>
      </div>
    </div>
  );
}
