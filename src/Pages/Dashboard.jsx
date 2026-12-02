import { Link } from "react-router-dom";
import BagPanel from "../components/bagpanel";

function Dashboard({ products, search, addToBag, bagItems }) {
  // keep only the products that match the search box
  const word = search.toLowerCase();
  const shownProducts = products.filter(function (product) {
    return (
      product.name.toLowerCase().includes(word) ||
      product.category.toLowerCase().includes(word)
    );
  });

  return (
    <section className="grid grid-cols-1 gap-6 px-3 py-4 pl-16 md:pl-20 md:pr-4 lg:grid-cols-[1fr_260px]">
      <div className="min-w-0">
        <div className="grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 sm:gap-x-4 2xl:grid-cols-4">
          {shownProducts.map(function (product) {
            return (
              <div key={product.id}>
                <Link to={"/product/" + product.id}>
                  <div className="flex h-36 items-center justify-center rounded-2xl bg-white p-4 md:h-40">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full object-contain"
                    />
                  </div>
                </Link>

                <Link to={"/product/" + product.id}>
                  <h3 className="mt-3 text-base">{product.name}</h3>
                </Link>
                <p className="text-xs text-stone-500">{product.color}</p>

                <div className="mt-2 grid grid-cols-[1fr_auto] items-center gap-2">
                  <p className="text-sm font-medium text-amber-700">
                    R {product.price.toFixed(2)}
                  </p>
                  <button
                    onClick={function () {
                      addToBag(product);
                    }}
                    aria-label={"Add " + product.name + " to bag"}
                    className="rounded-lg bg-stone-900 p-2 text-amber-400 hover:bg-stone-700"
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

      <BagPanel bagItems={bagItems} showCheckout={false} />
    </section>
  );
}

export default Dashboard;
