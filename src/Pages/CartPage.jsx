import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { selectCartItems, selectCartTotalPrice, removeItem, increaseQty, decreaseQty } from '../store/cartSlice';

function CartPage() {
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotalPrice);
  const dispatch = useDispatch();

  return (
    <section className="grid gap-8 md:grid-cols-[1fr_250px]">
      <div>
        <h1 className="mb-6 text-3xl font-bold">Check your Bag Items</h1>

        {items.length === 0 && (
          <p className="text-stone-600">
            Your bag is empty.{' '}
            <Link to="/" className="font-semibold text-amber-700">
              Start shopping
            </Link>
          </p>
        )}

        <div className="space-y-4">
          {items.map(function (item) {
            return (
              <div key={item.id} className="flex gap-4 rounded-xl bg-white p-4 shadow-md">
                <img src={item.image} alt={item.name} className="h-28 w-28 rounded-xl object-contain" />

                <div className="flex-1">
                  <h3 className="text-lg font-semibold">{item.name}</h3>
                  <p className="text-sm text-stone-500">{item.variant}</p>
                  <p className="mt-2 text-sm">
                    R {item.price.toFixed(2)} x {item.qty}
                  </p>

                  <div className="mt-2 flex items-center gap-3">
                    <button
                      onClick={function () {
                        dispatch(decreaseQty(item.id));
                      }}
                      className="rounded-xl bg-stone-100 px-3 py-1 text-rose-700"
                    >
                      −
                    </button>
                    <span>{item.qty}</span>
                    <button
                      onClick={function () {
                        dispatch(increaseQty(item.id));
                      }}
                      className="rounded-xl bg-stone-100 px-3 py-1 text-amber-700"
                    >
                      +
                    </button>
                    <button
                      onClick={function () {
                        dispatch(removeItem(item.id));
                      }}
                      className="ml-auto text-sm text-rose-700"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bag */}
      <div className="h-fit rounded-xl bg-white p-6 text-center shadow-md">
        <h2 className="text-xl font-semibold">Bag</h2>

        <div className="mt-4 grid grid-cols-3 gap-2">
          {items.map(function (item) {
            return <img key={item.id} src={item.image} alt={item.name} className="h-16 w-full rounded-xl object-contain" />;
          })}
        </div>

        <p className="mt-4 text-sm">
          Bag Total: <span className="font-semibold">R {total.toFixed(2)}</span>
        </p>

        {items.length > 0 && (
          <Link to="/checkout" className="mt-4 inline-block rounded-xl bg-stone-900 px-4 py-2 text-sm font-semibold text-amber-400 hover:bg-stone-700">
            Checkout
          </Link>
        )}
      </div>
    </section>
  );
}

export default CartPage;