import { Link, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectCartTotalQty } from '../store/cartSlice';

function Navbar({ search, setSearch, openSidebar }) {
  const totalQty = useSelector(selectCartTotalQty);
  const navigate = useNavigate();

  function handleSearch(e) {
    setSearch(e.target.value);
    navigate('/');
  }

  return (
    <header className="sticky top-0 z-30 flex items-center gap-4 bg-stone-900 px-4 py-3 md:px-8">
      <button onClick={openSidebar} className="text-2xl text-amber-400">
        ☰
      </button>

      <Link to="/" className="text-xl font-semibold text-amber-400">
        Happy Jewels
      </Link>

      <input
        type="text"
        value={search}
        onChange={handleSearch}
        placeholder="Search rings, necklaces, earrings..."
        className="mx-auto hidden w-full max-w-md rounded-xl bg-amber-50 px-4 py-2 text-sm text-stone-800 outline-none md:block"
      />

      <Link to="/cart" className="relative ml-auto text-2xl">
        👜
        <span className="absolute -right-2 -top-2 rounded-full bg-amber-500 px-1.5 text-xs font-semibold text-stone-900">
          {totalQty}
        </span>
      </Link>
    </header>
  );
}

export default Navbar;