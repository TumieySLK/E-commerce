import { useLocation, useNavigate } from 'react-router-dom';

function Navbar({ search, setSearch }) {
  const location = useLocation();
  const navigate = useNavigate();

  
  if (location.pathname !== '/') {
    return null;
  }

  return (
    <div className="px-3 pl-16 pt-4 md:pl-20 md:pr-4">
      <div className="mx-auto max-w-sm">
        <label className="text-xs text-stone-500">Search Item</label>
        <input
          type="text"
          value={search}
          onChange={function (e) {
            setSearch(e.target.value);
            navigate('/');
          }}
          placeholder="Solitaire Ring, Pearl Necklace, ..."
          className="mt-1 w-full rounded-xl bg-white px-4 py-3 text-sm shadow-md outline-none focus:ring-2 focus:ring-amber-500"
        />
      </div>
    </div>
  );
}

export default Navbar;