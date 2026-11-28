import { Link } from 'react-router-dom';

function Sidebar({ open, close }) {
  if (open === false) {
    return null;
  }

  return (
    <div>
      <div onClick={close} className="fixed inset-0 z-40 bg-black/40"></div>

      <aside className="fixed left-0 top-0 z-50 h-full w-64 bg-stone-900 p-6 shadow-md">
        <h2 className="mb-6 text-xl font-semibold text-amber-400">Happy Jewels</h2>

        <Link to="/" onClick={close} className="block rounded-xl px-4 py-3 font-semibold text-amber-100 hover:bg-stone-800">
          Shop
        </Link>
        <Link to="/cart" onClick={close} className="block rounded-xl px-4 py-3 font-semibold text-amber-100 hover:bg-stone-800">
          My Bag
        </Link>
      </aside>
    </div>
  );
}

export default Sidebar;