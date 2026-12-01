import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  selectCartItems,
  selectCartTotalPrice,
  removeItem,
  increaseQty,
  decreaseQty,
} from "../store/cartSlice";

function CartPage() {
  const items = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();
  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  if (items.length === 0) {
    return (
      <section className="p-8 text-center">
        <h2 className="text-2xl font-bold">Your Bag is Empty</h2>
        <Link to="/" className="mt-4 inline-block text-amber-700 underline">
          Go Shopping
        </Link>
      </section>
    );
  }

  return (
    <section className="p-6">
      <h2 className="text-2xl font-bold mb-6">Check your Bag Items</h2>

      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex gap-4 rounded-xl bg-white p-4 shadow-md"
          >
            {/* THIS IS THE FIX FOR IMAGES */}
            <img
              src={item.image}
              alt={item.name}
              className="h-20 w-20 rounded-xl object-contain bg-stone-50 p-2"
              onError={(e) => {
                e.target.src = "https://via.placeholder.com/80?text=Jewel";
              }}
            />

            <div className="flex-1">
              <h3 className="text-lg font-semibold">{item.name}</h3>
              <p className="text-sm text-stone-500">
                {item.variant || "Rings"}
              </p>
              <p className="mt-2 text-sm">
                R {item.price.toFixed(2)} x {item.qty}
              </p>

              <div className="mt-2 flex items-center gap-3">
                <button
                  onClick={() => dispatch(decreaseQty(item.id))}
                  className="rounded-xl bg-stone-100 px-3 py-1 text-rose-700"
                >
                  -
                </button>
                <span>{item.qty}</span>
                <button
                  onClick={() => dispatch(increaseQty(item.id))}
                  className="rounded-xl bg-stone-100 px-3 py-1 text-amber-700"
                >
                  +
                </button>
                <button
                  onClick={() => dispatch(removeItem(item.id))}
                  className="ml-auto text-sm text-rose-700"
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 h-fit rounded-xl bg-white p-6 text-center shadow-md">
        <h2 className="text-xl font-semibold">Bag</h2>
        <div className="mt-4 grid grid-cols-3 gap-2">
          {items.map((item) => (
            <img
              key={item.id}
              src={item.image}
              alt={item.name}
              className="h-16 w-full rounded-lg object-contain bg-stone-50 p-1"
            />
          ))}
        </div>
        <p className="mt-4 text-sm">
          Bag Total: <span className="font-semibold">R {total.toFixed(2)}</span>
        </p>
        {items.length > 0 && (
          <Link
            to="/checkout"
            className="mt-4 inline-block rounded-xl bg-stone-900 px-4 py-2 text-white"
          >
            Checkout
          </Link>
        )}
      </div>
    </section>
  );
}

export default CartPage;
