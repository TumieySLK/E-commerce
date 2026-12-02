import { Link } from "react-router-dom";
import BagPanel from "../components/Bagpanel";

function CartPage({ bagItems, setBagItems }) {
  function increaseQty(id) {
    setBagItems(
      bagItems.map(function (item) {
        if (item.id === id) {
          return { ...item, qty: item.qty + 1 };
        }
        return item;
      }),
    );
  }

  function decreaseQty(id) {
    setBagItems(
      bagItems.map(function (item) {
        if (item.id === id && item.qty > 1) {
          return { ...item, qty: item.qty - 1 };
        }
        return item;
      }),
    );
  }

  function removeItem(id) {
    setBagItems(
      bagItems.filter(function (item) {
        return item.id !== id;
      }),
    );
  }

  return (
    <section className="grid grid-cols-1 gap-6 px-3 py-4 pl-16 md:pl-20 md:pr-4 lg:grid-cols-[1fr_260px]">
      <div className="min-w-0">
        <h1 className="mb-6 text-3xl">Check your Bag Items</h1>

        {bagItems.length === 0 && (
          <p className="text-stone-600">
            Your bag is empty.{" "}
            <Link to="/" className="font-semibold text-amber-700">
              Start shopping
            </Link>
          </p>
        )}

        <div className="grid gap-4">
          {bagItems.map(function (item) {
            return (
              <div
                key={item.id}
                className="grid grid-cols-[96px_1fr] gap-4 rounded-2xl bg-white p-4 md:grid-cols-[128px_1fr]"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-24 w-24 object-contain md:h-32 md:w-32"
                />

                <div className="grid content-between gap-2">
                  <div>
                    <div className="grid grid-cols-[1fr_auto] gap-2">
                      <h3 className="text-xl">{item.name}</h3>
                      <button
                        onClick={function () {
                          removeItem(item.id);
                        }}
                        className="text-xs text-rose-700"
                      >
                        Remove
                      </button>
                    </div>
                    <p className="text-sm text-stone-500">{item.color}</p>
                    <p className="mt-1 text-xs">{item.description}</p>
                    <p className="mt-1 text-sm text-amber-700">
                      ★★★★★ <span className="text-xs">{item.rating} / 5</span>
                    </p>
                  </div>

                  <div className="grid grid-cols-[1fr_auto] items-center gap-2 text-sm">
                    <p>
                      R {item.price.toFixed(2)} x {item.qty}
                    </p>
                    <div className="grid grid-cols-3 items-center gap-3 text-center">
                      <button
                        onClick={function () {
                          decreaseQty(item.id);
                        }}
                        className="text-rose-700"
                      >
                        −
                      </button>
                      <span>{item.qty}</span>
                      <button
                        onClick={function () {
                          increaseQty(item.id);
                        }}
                        className="text-amber-700"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <BagPanel bagItems={bagItems} showCheckout={true} />
    </section>
  );
}

export default CartPage;
