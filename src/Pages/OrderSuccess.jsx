//"Select a card" and "Add a new card"
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const INITIAL_CARDS = [
  { id: 1, label: "MasterCard ending in 4242" },
  { id: 2, label: "VISA Debit ending in 2894" },
];

const formatCardNumber = (value) =>
  value
    .replace(/\D/g, "")
    .slice(0, 16)
    .replace(/(\d{4})(?=\d)/g, "$1-");

const formatExpiry = (value) => {
  const digits = value.replace(/\D/g, "").slice(0, 6);
  return digits.length > 2
    ? `${digits.slice(0, 2)}/${digits.slice(2)}`
    : digits;
};

const cardBrand = (digits) => {
  if (digits.startsWith("4")) return "VISA";
  if (/^(5[1-5]|2[2-7])/.test(digits)) return "MasterCard";
  return "Card";
};

export default function PaymentPage() {
  const navigate = useNavigate();

  const [cards, setCards] = useState(INITIAL_CARDS);
  const [selectedId, setSelectedId] = useState(INITIAL_CARDS[0].id);

  const [form, setForm] = useState({
    name: "",
    number: "",
    expiry: "",
    cvv: "",
    makeDefault: true,
  });
  const [error, setError] = useState("");

  const update = (field, value) => {
    setError("");
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleAddCard = (e) => {
    e.preventDefault();

    const digits = form.number.replace(/\D/g, "");
    if (!form.name.trim()) return setError("Enter the cardholder name.");
    if (digits.length !== 16)
      return setError("Card number must have 16 digits.");
    if (!/^(0[1-9]|1[0-2])\/\d{4}$/.test(form.expiry))
      return setError("Enter the expiry date as MM/YYYY.");
    if (!/^\d{3,4}$/.test(form.cvv))
      return setError("CVV must be 3 or 4 digits.");

    const newCard = {
      id: Date.now(),
      label: `${cardBrand(digits)} ending in ${digits.slice(-4)}`,
    };
    setCards((prev) => [...prev, newCard]);
    if (form.makeDefault) setSelectedId(newCard.id);

    setForm({ name: "", number: "", expiry: "", cvv: "", makeDefault: true });
  };

  const handleUseSelected = () => {
    navigate("/checkout");
  };

  return (
    <div style={s.page}>
      <div style={s.column}>
        {/* ----------  Select a card ---------- */}
        <section style={s.card}>
          <h2 style={s.heading}>SELECT A CARD</h2>
          <div role="radiogroup" aria-label="Saved cards" style={s.cardList}>
            {cards.map((card) => (
              <label key={card.id} style={s.cardOption}>
                <input
                  type="radio"
                  name="saved-card"
                  checked={selectedId === card.id}
                  onChange={() => setSelectedId(card.id)}
                  style={s.radio}
                />
                <span aria-hidden="true" style={s.cardIcon}>
                  💳
                </span>
                <span
                  style={{ fontWeight: selectedId === card.id ? 600 : 400 }}
                >
                  {card.label}
                </span>
              </label>
            ))}
          </div>
          <button type="button" style={s.useBtn} onClick={handleUseSelected}>
            Use selected card
          </button>
        </section>

        {/* ---------- Add a new card ---------- */}
        <section style={s.card}>
          <h2 style={s.heading}>ADD A NEW CARD</h2>

          <form onSubmit={handleAddCard} noValidate>
            <label style={s.label} htmlFor="cardholder">
              Cardholder Name
            </label>
            <input
              id="cardholder"
              style={s.input}
              placeholder="Jane Smith"
              value={form.name}
              onChange={(e) => update("name", e.target.value)}
              autoComplete="cc-name"
            />

            <label style={s.label} htmlFor="cardnumber">
              Card Number
            </label>
            <div style={s.inputWithIcon}>
              <span aria-hidden="true" style={s.inlineIcon}>
                💳
              </span>
              <input
                id="cardnumber"
                style={s.bareInput}
                placeholder="5126-5987-2214-7621"
                inputMode="numeric"
                value={form.number}
                onChange={(e) =>
                  update("number", formatCardNumber(e.target.value))
                }
                autoComplete="cc-number"
              />
            </div>

            <div style={s.twoCol}>
              <div style={s.colField}>
                <label style={s.label} htmlFor="expiry">
                  Expiry Date
                </label>
                <div style={s.inputWithIcon}>
                  <span aria-hidden="true" style={s.inlineIcon}>
                    📅
                  </span>
                  <input
                    id="expiry"
                    style={s.bareInput}
                    placeholder="MM/YYYY"
                    inputMode="numeric"
                    value={form.expiry}
                    onChange={(e) =>
                      update("expiry", formatExpiry(e.target.value))
                    }
                    autoComplete="cc-exp"
                  />
                </div>
              </div>
              <div style={s.colField}>
                <label style={s.label} htmlFor="cvv">
                  CVV
                </label>
                <input
                  id="cvv"
                  style={s.input}
                  placeholder="123"
                  inputMode="numeric"
                  maxLength={4}
                  value={form.cvv}
                  onChange={(e) =>
                    update("cvv", e.target.value.replace(/\D/g, ""))
                  }
                  autoComplete="cc-csc"
                />
              </div>
            </div>

            <label style={s.checkRow}>
              <input
                type="checkbox"
                checked={form.makeDefault}
                onChange={(e) => update("makeDefault", e.target.checked)}
              />
              <span>Save this as your default payment method</span>
            </label>

            {error && (
              <p role="alert" style={s.error}>
                {error}
              </p>
            )}

            <button type="submit" style={s.addBtn}>
              <span aria-hidden="true">💳</span> Add Payment Method
            </button>
          </form>

          <div style={s.footerRow}>
            <button
              type="button"
              style={s.backBtn}
              onClick={() => navigate(-1)}
            >
              <span aria-hidden="true">‹</span> Back
            </button>
            <span style={s.secure}>
              <span aria-hidden="true">🔒</span> Secure Connection
            </span>
          </div>
        </section>
      </div>
    </div>
  );
}

// style
const s = {
  page: {
    minHeight: "100vh",
    background: "#f3f3fa",
    padding: "56px 16px",
    boxSizing: "border-box",
    display: "flex",
    justifyContent: "center",
    fontFamily: "'Inter', system-ui, sans-serif",
    color: "#1c1c28",
  },
  column: {
    width: 676,
    maxWidth: "100%",
    display: "flex",
    flexDirection: "column",
    gap: 24,
  },
  card: {
    background: "#fff",
    borderRadius: 8,
    padding: "28px 32px",
    boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
  },
  heading: {
    margin: "0 0 20px",
    fontSize: 22,
    letterSpacing: "0.18em",
    fontWeight: 600,
  },

  cardList: {
    display: "flex",
    flexDirection: "column",
    gap: 14,
    marginBottom: 20,
  },
  cardOption: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    fontSize: 14,
    cursor: "pointer",
  },
  radio: { accentColor: "#1d1d2b" },
  cardIcon: { fontSize: 16 },
  useBtn: {
    padding: "8px 18px",
    background: "#fff",
    border: "1.5px solid #4a5fc1",
    borderRadius: 6,
    fontSize: 13,
    cursor: "pointer",
  },

  label: {
    display: "block",
    margin: "16px 0 6px",
    fontSize: 12,
    color: "#8a8a99",
  },
  input: {
    width: "100%",
    boxSizing: "border-box",
    padding: "12px 14px",
    border: "1px solid #dcdce6",
    borderRadius: 6,
    fontSize: 14,
    background: "#fff",
    color: "#1c1c28",
  },
  inputWithIcon: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    padding: "0 14px",
    border: "1px solid #dcdce6",
    borderRadius: 6,
    background: "#fff",
  },
  inlineIcon: { fontSize: 14 },
  bareInput: {
    flex: 1,
    minWidth: 0,
    padding: "12px 0",
    border: "none",
    outline: "none",
    fontSize: 14,
    background: "transparent",
    color: "#1c1c28",
  },
  twoCol: { display: "flex", gap: 24 },
  colField: { flex: 1 },

  checkRow: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    margin: "24px 0",
    fontSize: 14,
    cursor: "pointer",
  },
  error: { margin: "0 0 12px", fontSize: 13, color: "#c8203c" },
  addBtn: {
    width: "100%",
    padding: "13px 0",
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
    marginTop: 24,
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
