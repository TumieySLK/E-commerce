import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { products } from "../data/products";
import {
  addItem,
  selectCartItems,
  selectCartTotalPrice,
} from "../store/cartSlice";

function Dashboard({ search }) {
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);
  const total = useSelector(selectCartTotalPrice);

  // keep only the products that match the search box
  const word = search.toLowerCase();
  const shownProducts = products.filter(function (product) {
    return (
      product.name.toLowerCase().includes(word) ||
      product.category.toLowerCase().includes(word)
    );
  });

  return (
    <section className="grid gap-8 md:grid-cols-[1fr_250px]">
      <div>
        <h1 className="mb-6 text-3xl font-bold">Shine a little brighter</h1>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {shownProducts.map(function (product) {
            return (
              <div
                key={product.id}
                className="rounded-xl bg-white p-4 shadow-md"
              >
                <Link
                  to={"/product/" + product.id}
                  state={{ product: product }}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-40 w-full rounded-xl object-contain"
                  />
                </Link>
                <h3 className="mt-3 text-lg font-semibold">{product.name}</h3>
                <p className="text-sm text-stone-500">{product.variant}</p>
                <p className="text-sm text-stone-400">{product.category}</p>
                <div className="mt-2 flex items-center justify-between">
                  <p className="font-semibold text-amber-700">
                    R {product.price.toFixed(2)}
                  </p>
                  <button
                    onClick={function () {
                      dispatch(addItem(product));
                    }}
                    className="rounded-xl bg-stone-900 px-3 py-2 text-amber-400 hover:bg-stone-700"
                  >
                    👜
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {shownProducts.length === 0 && (
          <p className="text-stone-600">
            No jewellery found. Try another word.
          </p>
        )}
      </div>

      {/* Bag */}
      <div className="h-fit rounded-xl bg-white p-6 text-center shadow-md">
        <h2 className="text-xl font-semibold">Bag</h2>

        {cartItems.length === 0 && (
          <p className="mt-3 text-sm text-stone-500">Your bag is empty.</p>
        )}

        <div className="mt-4 grid grid-cols-3 gap-2">
          {cartItems.map(function (item) {
            return (
              <img
                key={item.id}
                src={item.image}
                alt={item.name}
                className="h-16 w-full rounded-xl object-contain"
              />
            );
          })}
        </div>

        <p className="mt-4 text-sm">
          Bag Total: <span className="font-semibold">R {total.toFixed(2)}</span>
        </p>

        <Link
          to="/cart"
          className="mt-4 inline-block rounded-xl bg-stone-900 px-4 py-2 text-sm font-semibold text-amber-400 hover:bg-stone-700"
        >
          View Bag
        </Link>
      </div>
    </section>
  );
}

export default Dashboard;
