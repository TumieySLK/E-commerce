import { Link, useLocation } from 'react-router-dom';

function Sidebar({ open, onOpen, onClose }) {
  const location = useLocation();

  const onShop = location.pathname === '/' || location.pathname.startsWith('/product');
  const onBag = location.pathname === '/cart';

  const activeClass = 'flex items-center gap-3 rounded-lg bg-amber-500 p-2 text-stone-900';
  const normalClass = 'flex items-center gap-3 rounded-lg p-2 text-amber-100 hover:bg-stone-800';

  let widthClass = 'w-12 md:w-14';
  if (open) {
    widthClass = 'w-40 md:w-44';
  }

  function handleMenu() {
    if (open) {
      onClose();
    } else {
      onOpen();
    }
  }

  return (
    <aside className={'fixed left-2 top-2 z-40 flex h-[calc(100vh-1rem)] flex-col rounded-xl bg-stone-900 p-2 transition-all ' + widthClass}>
      {/* Logo */}
      <div className="flex items-center gap-3 p-2 text-amber-400">
        <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="currentColor">
          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
        </svg>
        {open && <span className="font-bold">Happy Jewels</span>}
      </div>

      {/* Menu */}
      <button onClick={handleMenu} className={'mt-4 ' + normalClass}>
        <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M3 6h18" />
          <path d="M3 12h18" />
          <path d="M3 18h18" />
        </svg>
        {open && <span>Menu</span>}
      </button>

      {/* Shop */}
      <Link to="/" className={'mt-2 ' + (onShop ? activeClass : normalClass)}>
        <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 9l1-5h16l1 5" />
          <path d="M3 9v11h18V9" />
          <path d="M9 20v-6h6v6" />
        </svg>
        {open && <span>Shop</span>}
      </Link>

      {/* Bag */}
      <Link to="/cart" className={'mt-2 ' + (onBag ? activeClass : normalClass)}>
        <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
          <path d="M3 6h18" />
          <path d="M16 10a4 4 0 0 1-8 0" />
        </svg>
        {open && <span>My Bag</span>}
      </Link>

      {/* Logout */}
      <Link to="/" className="mt-auto flex items-center gap-3 rounded-lg bg-rose-700 p-2 text-white">
        <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
          <path d="M16 17l5-5-5-5" />
          <path d="M21 12H9" />
        </svg>
        {open && <span>Logout</span>}
      </Link>
    </aside>
  );
}

export default Sidebar;