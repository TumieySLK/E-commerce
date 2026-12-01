import { Link, useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import products from '../data/products';
import { addItem } from '../store/cartSlice';
import BagPanel from '../components/Bagpanel';

function ProductPage() {
  const { id } = useParams();
  const dispatch = useDispatch();

  // find the product that matches the id in the link
  const product = products.find(function (item) {
    return item.id === id;
  });

  if (product === undefined) {
    return (
      <div>
        <p className="mb-4">We could not find that product.</p>
        <Link to="/" className="font-semibold text-amber-700">
          Back to shop
        </Link>
      </div>
    );
  }

  return (
    <section className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_260px]">
      <div className="min-w-0">
        <Link to="/" className="text-sm text-stone-700">
          ‹ Back
        </Link>

        <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-[auto_1fr]">
          {/* pictures */}
          <div className="grid grid-cols-[auto_1fr] gap-3">
            <div className="grid content-start gap-3">
              <div className="h-10 w-10 rounded-lg bg-white p-1">
                <img src={product.image} alt={product.name} className="h-full w-full object-contain" />
              </div>
              <div className="h-10 w-10 rounded-lg bg-white p-1">
                <img src={product.image} alt={product.name} className="h-full w-full object-contain" />
              </div>
              <div className="h-10 w-10 rounded-lg bg-white p-1">
                <img src={product.image} alt={product.name} className="h-full w-full object-contain" />
              </div>
            </div>

            <div className="flex h-72 items-center justify-center rounded-2xl bg-white p-4 md:w-64">
              <img src={product.image} alt={product.name} className="h-full object-contain" />
            </div>
          </div>

          {/* details */}
          <div>
            <h1 className="text-3xl md:text-4xl">{product.name}</h1>
            <p className="text-xl text-stone-500">{product.variant}</p>
            <p className="mt-3 text-sm text-amber-700">
              ★★★★★ <span className="text-xs">{product.rating} / 5</span>
            </p>
            <p className="mt-2 text-xl">R {product.price.toFixed(2)}</p>
            <p className="mt-2 text-sm">{product.description}</p>

            <div className="mt-4 grid justify-items-end">
              <button
                onClick={function () {
                  dispatch(addItem(product));
                }}
                className="inline-flex items-center gap-2 rounded-full bg-stone-900 px-5 py-2 text-sm font-semibold text-amber-400 hover:bg-stone-700"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                  <path d="M3 6h18" />
                  <path d="M16 10a4 4 0 0 1-8 0" />
                </svg>
                Add to Bag
              </button>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="mt-8 border-t-2 border-stone-300 pt-4">
          <h2 className="text-2xl">Description</h2>
          <p className="mt-2 text-sm text-stone-600">{product.description}</p>
          <p className="mt-2 text-sm text-stone-600">
            Category: {product.category} · Material: {product.variant}
          </p>
        </div>
      </div>

      <BagPanel showCheckout={false} />
    </section>
  );
}

export default ProductPage;