function Navbar({ search, setSearch }) {
  return (
    <div className="mx-auto max-w-sm">
      <label className="text-xs text-stone-500">Search Item</label>
      <input
        type="text"
        value={search}
        onChange={function (e) {
          setSearch(e.target.value);
        }}
        placeholder="Solitaire Ring, Pearl Necklace, ..."
        className="mt-1 w-full rounded-xl bg-white px-4 py-3 text-sm shadow-md outline-none focus:ring-2 focus:ring-amber-500"
      />
    </div>
  );
}

export default Navbar;