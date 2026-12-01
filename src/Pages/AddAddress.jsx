// Add address form
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const FIELDS = [
  {
    name: "name",
    label: "Shipping Name",
    placeholder: "Jane Smith",
    autoComplete: "name",
  },
  {
    name: "street",
    label: "Street Name",
    placeholder: "14 Patterson Street",
    autoComplete: "street-address",
  },
  {
    name: "city",
    label: "City",
    placeholder: "Springs",
    autoComplete: "address-level2",
  },
  {
    name: "state",
    label: "State/Province",
    placeholder: "Gauteng",
    autoComplete: "address-level1",
  },
  {
    name: "country",
    label: "Country",
    placeholder: "South Africa",
    autoComplete: "country-name",
  },
];

export default function AddressPage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    street: "",
    city: "",
    state: "",
    country: "",
    makeDefault: true,
  });
  const [error, setError] = useState("");

  const update = (field, value) => {
    setError("");
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const missing = FIELDS.find((f) => !form[f.name].trim());
    if (missing) return setError(`Enter the ${missing.label.toLowerCase()}.`);

    const address = {
      name: form.name.trim(),
      street: form.street.trim(),
      region: `${form.city.trim()}, ${form.state.trim()}`,
      country: form.country.trim(),
      isDefault: form.makeDefault,
    };

    console.log("Address to save:", address);
    navigate("/checkout");
  };

  return (
    <div style={s.page}>
      <section style={s.card}>
        <form onSubmit={handleSubmit} noValidate>
          {FIELDS.map((field, index) => (
            <div key={field.name}>
              <label
                htmlFor={field.name}
                style={{ ...s.label, marginTop: index === 0 ? 0 : 20 }}
              >
                {field.label}
              </label>
              <input
                id={field.name}
                style={s.input}
                placeholder={field.placeholder}
                autoComplete={field.autoComplete}
                value={form[field.name]}
                onChange={(e) => update(field.name, e.target.value)}
              />
            </div>
          ))}

          <label style={s.checkRow}>
            <input
              type="checkbox"
              checked={form.makeDefault}
              onChange={(e) => update("makeDefault", e.target.checked)}
            />
            <span>Save this as your default address</span>
          </label>

          {error && (
            <p role="alert" style={s.error}>
              {error}
            </p>
          )}

          <button type="submit" style={s.addBtn}>
            Add Address
          </button>
        </form>

        <div style={s.footerRow}>
          <button type="button" style={s.backBtn} onClick={() => navigate(-1)}>
            <span aria-hidden="true">‹</span> Back
          </button>
          <span style={s.secure}>
            <span aria-hidden="true">🔒</span> Secure Connection
          </span>
        </div>
      </section>
    </div>
  );
}

//Style
const s = {
  page: {
    minHeight: "100vh",
    background: "#f3f3fa",
    padding: "56px 16px",
    boxSizing: "border-box",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    fontFamily: "'Inter', system-ui, sans-serif",
    color: "#1c1c28",
  },
  card: {
    width: 676,
    maxWidth: "100%",
    boxSizing: "border-box",
    background: "#fff",
    borderRadius: 8,
    padding: "32px 40px",
    boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
  },
  label: { display: "block", marginBottom: 8, fontSize: 12, color: "#8a8a99" },
  input: {
    width: "100%",
    boxSizing: "border-box",
    padding: "16px 18px",
    border: "1px solid #dcdce6",
    borderRadius: 8,
    fontSize: 15,
    background: "#fff",
    color: "#1c1c28",
    boxShadow: "0 2px 6px rgba(0,0,0,0.04)",
  },
  checkRow: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    margin: "28px 0",
    fontSize: 14,
    cursor: "pointer",
  },
  error: { margin: "0 0 12px", fontSize: 13, color: "#c8203c" },
  addBtn: {
    width: "100%",
    padding: "14px 0",
    background: "#1d1d2b",
    color: "#fff",
    border: "none",
    borderRadius: 8,
    fontSize: 14,
    cursor: "pointer",
  },
  footerRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 28,
  },
  backBtn: {
    padding: "8px 18px",
    background: "#fff",
    border: "1.5px solid #4a5fc1",
    borderRadius: 6,
    fontSize: 13,
    cursor: "pointer",
  },
  secure: { fontSize: 13, color: "#2f8f5b" },
};
