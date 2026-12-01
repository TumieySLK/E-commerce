import { products } from "../data/products";

export default function Dashboard({ search, addToBag }) {
  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="flex-1 p-8 bg-[#f5f1eb]">
      {/* Search like Figma */}
      <div className="flex justify-center mb-8">
        <input
          value={search}
          onChange={(e) => {}}
          placeholder="Search rings, necklaces, earrings..."
          className="w-[400px] px-4 py-2 rounded-full bg-white shadow-sm text-sm outline-none"
        />
      </div>

      {/* Figma 4-column grid */}
      <div className="grid grid-cols-4 gap-6">
        {filtered.map((p) => (
          <div
            key={p.id}
            className="bg-white rounded-[18px] p-4 flex flex-col shadow-sm hover:shadow-md transition"
          >
            <div className="bg-[#faf6f1] rounded-xl h-44 flex items-center justify-center mb-3">
              <img src={p.image} alt={p.name} className="h-36 object-contain" />
            </div>
            <h3 className="text-[13px] font-bold leading-tight">{p.name}</h3>
            <p className="text-[11px] text-gray-400">{p.category}</p>
            <div className="flex justify-between items-center mt-3">
              <span className="text-[13px] font-bold">
                R {p.price.toFixed(2)}
              </span>
              <button
                onClick={() => addToBag(p)}
                className="bg-black text-white w-6 h-6 rounded-[6px] flex items-center justify-center text-xs hover:bg-zinc-800"
              >
                +
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
