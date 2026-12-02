import { Link } from "react-router-dom";

function BagPanel({ bagItems, showCheckout }) {
  let total = 0;
  bagItems.forEach(function (item) {
    total = total + item.price * item.qty;
  });

  return (
    <aside className="h-fit border-t-2 border-stone-300 pt-6 text-center lg:border-l-2 lg:border-t-0 lg:pl-6 lg:pt-0">
      <h2 className="text-3xl">Bag</h2>

      {bagItems.length === 0 && (
        <p className="mt-3 text-sm text-stone-500">Your bag is empty.</p>
      )}

      <div className="mt-4 grid grid-cols-3 gap-2">
        {bagItems.map(function (item) {
          return (
            <div key={item.id} className="rounded-xl bg-white p-1">
              <img
                src={item.image}
                alt={item.name}
                className="h-14 w-full object-contain"
              />
            </div>
          );
        })}
      </div>

      {showCheckout === true && (
        <p className="mt-5 text-sm">
          Bag Total: <span className="font-semibold">R {total.toFixed(2)}</span>
        </p>
      )}

      <Link
        to={showCheckout === true ? "/checkout" : "/cart"}
        className="mt-4 inline-flex items-center gap-2 rounded-full bg-stone-900 px-5 py-2 text-sm font-semibold text-amber-400 hover:bg-stone-700"
      >
        <svg
          className="h-4 w-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
          <path d="M3 6h18" />
          <path d="M16 10a4 4 0 0 1-8 0" />
        </svg>
        {showCheckout === true ? "Checkout" : "View Bag"}
      </Link>
    </aside>
  );
}

export default BagPanel;
