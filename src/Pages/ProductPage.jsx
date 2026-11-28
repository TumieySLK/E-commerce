import { Link, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addItem, selectCartItems, selectCartTotalPrice } from '../store/cartSlice';

function ProductPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);
  const total = useSelector(selectCartTotalPrice);

  let productView = null;

  if (id === 'p1') {
    productView = (
      <div>
        <div className="mt-4 grid gap-6 md:grid-cols-2">
          <img src="/assets/classic-solitaire-ring.png" alt="Classic Solitaire Ring" className="h-72 w-full rounded-xl bg-white object-contain shadow-md" />
          <div>
            <h1 className="text-4xl font-bold">Classic Solitaire Ring</h1>
            <p className="text-xl text-stone-500">White Gold</p>
            <p className="mt-2 text-sm text-amber-700">★★★★★ 4.8 / 5</p>
            <p className="mt-2 text-2xl font-semibold">R 24999.00</p>
            <button
              onClick={function () {
                dispatch(addItem({ id: 'p1', name: 'Classic Solitaire Ring', variant: 'White Gold', price: 24999, image: '/assets/classic-solitaire-ring.png' }));
              }}
              className="mt-4 rounded-xl bg-stone-900 px-5 py-2 font-semibold text-amber-400 hover:bg-stone-700"
            >
              Add to Bag
            </button>
          </div>
        </div>
        <div className="mt-8 border-t border-stone-300 pt-6">
          <h2 className="text-2xl font-semibold">Description</h2>
          <p className="mt-2 text-stone-600">A timeless ring with one sparkling stone on a slim white gold band. Simple, elegant and made for forever.</p>
          <p className="mt-2 text-stone-600">Category: Rings</p>
        </div>
      </div>
    );
  }

  if (id === 'p2') {
    productView = (
      <div>
        <div className="mt-4 grid gap-6 md:grid-cols-2">
          <img src="/assets/golden-trio-ring-set.png" alt="Golden Trio Ring Set" className="h-72 w-full rounded-xl bg-white object-contain shadow-md" />
          <div>
            <h1 className="text-4xl font-bold">Golden Trio Ring Set</h1>
            <p className="text-xl text-stone-500">18k Yellow Gold</p>
            <p className="mt-2 text-sm text-amber-700">★★★★★ 4.6 / 5</p>
            <p className="mt-2 text-2xl font-semibold">R 9999.00</p>
            <button
              onClick={function () {
                dispatch(addItem({ id: 'p2', name: 'Golden Trio Ring Set', variant: '18k Yellow Gold', price: 9999, image: '/assets/golden-trio-ring-set.png' }));
              }}
              className="mt-4 rounded-xl bg-stone-900 px-5 py-2 font-semibold text-amber-400 hover:bg-stone-700"
            >
              Add to Bag
            </button>
          </div>
        </div>
        <div className="mt-8 border-t border-stone-300 pt-6">
          <h2 className="text-2xl font-semibold">Description</h2>
          <p className="mt-2 text-stone-600">Get all three gold rings for R9 999. A square, an oval link and a cross, each set with tiny sparkling stones. Wear them together or on their own.</p>
          <p className="mt-2 text-stone-600">Category: Rings</p>
        </div>
      </div>
    );
  }

  if (id === 'p3') {
    productView = (
      <div>
        <div className="mt-4 grid gap-6 md:grid-cols-2">
          <img src="/assets/blossom-cluster-rings.png" alt="Blossom Cluster Rings" className="h-72 w-full rounded-xl bg-white object-contain shadow-md" />
          <div>
            <h1 className="text-4xl font-bold">Blossom Cluster Rings</h1>
            <p className="text-xl text-stone-500">Rose Gold</p>
            <p className="mt-2 text-sm text-amber-700">★★★★★ 4.7 / 5</p>
            <p className="mt-2 text-2xl font-semibold">R 16999.00</p>
            <button
              onClick={function () {
                dispatch(addItem({ id: 'p3', name: 'Blossom Cluster Rings', variant: 'Rose Gold', price: 16999, image: '/assets/blossom-cluster-rings.png' }));
              }}
              className="mt-4 rounded-xl bg-stone-900 px-5 py-2 font-semibold text-amber-400 hover:bg-stone-700"
            >
              Add to Bag
            </button>
          </div>
        </div>
        <div className="mt-8 border-t border-stone-300 pt-6">
          <h2 className="text-2xl font-semibold">Description</h2>
          <p className="mt-2 text-stone-600">Get both rose gold rings for R16 999. One has a delicate flower and the other has three glittering clusters.</p>
          <p className="mt-2 text-stone-600">Category: Rings</p>
        </div>
      </div>
    );
  }

  if (id === 'p4') {
    productView = (
      <div>
        <div className="mt-4 grid gap-6 md:grid-cols-2">
          <img src="/assets/midnight-halo-ring.png" alt="Midnight Halo Ring" className="h-72 w-full rounded-xl bg-white object-contain shadow-md" />
          <div>
            <h1 className="text-4xl font-bold">Midnight Halo Ring</h1>
            <p className="text-xl text-stone-500">Rose Gold</p>
            <p className="mt-2 text-sm text-amber-700">★★★★★ 4.9 / 5</p>
            <p className="mt-2 text-2xl font-semibold">R 19999.00</p>
            <button
              onClick={function () {
                dispatch(addItem({ id: 'p4', name: 'Midnight Halo Ring', variant: 'Rose Gold', price: 19999, image: '/assets/midnight-halo-ring.png' }));
              }}
              className="mt-4 rounded-xl bg-stone-900 px-5 py-2 font-semibold text-amber-400 hover:bg-stone-700"
            >
              Add to Bag
            </button>
          </div>
        </div>
        <div className="mt-8 border-t border-stone-300 pt-6">
          <h2 className="text-2xl font-semibold">Description</h2>
          <p className="mt-2 text-stone-600">A bold centre stone surrounded by tiny sparkling diamonds on a rose gold band. Made for special nights.</p>
          <p className="mt-2 text-stone-600">Category: Rings</p>
        </div>
      </div>
    );
  }

  if (id === 'p5') {
    productView = (
      <div>
        <div className="mt-4 grid gap-6 md:grid-cols-2">
          <img src="/assets/duo-stone-cuff.png" alt="Duo Stone Cuff" className="h-72 w-full rounded-xl bg-white object-contain shadow-md" />
          <div>
            <h1 className="text-4xl font-bold">Duo Stone Cuff</h1>
            <p className="text-xl text-stone-500">Rose Gold</p>
            <p className="mt-2 text-sm text-amber-700">★★★★★ 4.4 / 5</p>
            <p className="mt-2 text-2xl font-semibold">R 4499.00</p>
            <button
              onClick={function () {
                dispatch(addItem({ id: 'p5', name: 'Duo Stone Cuff', variant: 'Rose Gold', price: 4499, image: '/assets/duo-stone-cuff.png' }));
              }}
              className="mt-4 rounded-xl bg-stone-900 px-5 py-2 font-semibold text-amber-400 hover:bg-stone-700"
            >
              Add to Bag
            </button>
          </div>
        </div>
        <div className="mt-8 border-t border-stone-300 pt-6">
          <h2 className="text-2xl font-semibold">Description</h2>
          <p className="mt-2 text-stone-600">A light open cuff with a pink stone on one end and a clear stone on the other. Easy to wear every day.</p>
          <p className="mt-2 text-stone-600">Category: Bracelets</p>
        </div>
      </div>
    );
  }

  if (id === 'p6') {
    productView = (
      <div>
        <div className="mt-4 grid gap-6 md:grid-cols-2">
          <img src="/assets/aqua-heart-bracelet.png" alt="Aqua Heart Bracelet" className="h-72 w-full rounded-xl bg-white object-contain shadow-md" />
          <div>
            <h1 className="text-4xl font-bold">Aqua Heart Bracelet</h1>
            <p className="text-xl text-stone-500">Sterling Silver</p>
            <p className="mt-2 text-sm text-amber-700">★★★★★ 4.5 / 5</p>
            <p className="mt-2 text-2xl font-semibold">R 3299.00</p>
            <button
              onClick={function () {
                dispatch(addItem({ id: 'p6', name: 'Aqua Heart Bracelet', variant: 'Sterling Silver', price: 3299, image: '/assets/aqua-heart-bracelet.png' }));
              }}
              className="mt-4 rounded-xl bg-stone-900 px-5 py-2 font-semibold text-amber-400 hover:bg-stone-700"
            >
              Add to Bag
            </button>
          </div>
        </div>
        <div className="mt-8 border-t border-stone-300 pt-6">
          <h2 className="text-2xl font-semibold">Description</h2>
          <p className="mt-2 text-stone-600">A fine silver chain with a soft aqua heart in the middle and sparkling stones on each side. A sweet gift for someone you love.</p>
          <p className="mt-2 text-stone-600">Category: Bracelets</p>
        </div>
      </div>
    );
  }

  if (id === 'p7') {
    productView = (
      <div>
        <div className="mt-4 grid gap-6 md:grid-cols-2">
          <img src="/assets/pearl-gold-bracelet-stack.png" alt="Pearl & Gold Bracelet Stack" className="h-72 w-full rounded-xl bg-white object-contain shadow-md" />
          <div>
            <h1 className="text-4xl font-bold">Pearl & Gold Bracelet Stack</h1>
            <p className="text-xl text-stone-500">18k Yellow Gold</p>
            <p className="mt-2 text-sm text-amber-700">★★★★★ 4.6 / 5</p>
            <p className="mt-2 text-2xl font-semibold">R 7299.00</p>
            <button
              onClick={function () {
                dispatch(addItem({ id: 'p7', name: 'Pearl & Gold Bracelet Stack', variant: '18k Yellow Gold', price: 7299, image: '/assets/pearl-gold-bracelet-stack.png' }));
              }}
              className="mt-4 rounded-xl bg-stone-900 px-5 py-2 font-semibold text-amber-400 hover:bg-stone-700"
            >
              Add to Bag
            </button>
          </div>
        </div>
        <div className="mt-8 border-t border-stone-300 pt-6">
          <h2 className="text-2xl font-semibold">Description</h2>
          <p className="mt-2 text-stone-600">Get the full stack for R7 299. Gold chains, a pearl strand and a little flower charm that look lovely together.</p>
          <p className="mt-2 text-stone-600">Category: Bracelets</p>
        </div>
      </div>
    );
  }

  if (id === 'p8') {
    productView = (
      <div>
        <div className="mt-4 grid gap-6 md:grid-cols-2">
          <img src="/assets/golden-wave-cuff.png" alt="Golden Wave Cuff" className="h-72 w-full rounded-xl bg-white object-contain shadow-md" />
          <div>
            <h1 className="text-4xl font-bold">Golden Wave Cuff</h1>
            <p className="text-xl text-stone-500">18k Yellow Gold</p>
            <p className="mt-2 text-sm text-amber-700">★★★★★ 4.5 / 5</p>
            <p className="mt-2 text-2xl font-semibold">R 5999.00</p>
            <button
              onClick={function () {
                dispatch(addItem({ id: 'p8', name: 'Golden Wave Cuff', variant: '18k Yellow Gold', price: 5999, image: '/assets/golden-wave-cuff.png' }));
              }}
              className="mt-4 rounded-xl bg-stone-900 px-5 py-2 font-semibold text-amber-400 hover:bg-stone-700"
            >
              Add to Bag
            </button>
          </div>
        </div>
        <div className="mt-8 border-t border-stone-300 pt-6">
          <h2 className="text-2xl font-semibold">Description</h2>
          <p className="mt-2 text-stone-600">A smooth, wide gold cuff with curved open ends. Simple on its own and strong enough to be the star of your outfit.</p>
          <p className="mt-2 text-stone-600">Category: Bracelets</p>
        </div>
      </div>
    );
  }

  if (id === 'p9') {
    productView = (
      <div>
        <div className="mt-4 grid gap-6 md:grid-cols-2">
          <img src="/assets/crystal-bow-earrings.png" alt="Crystal Bow Earrings" className="h-72 w-full rounded-xl bg-white object-contain shadow-md" />
          <div>
            <h1 className="text-4xl font-bold">Crystal Bow Earrings</h1>
            <p className="text-xl text-stone-500">Sterling Silver</p>
            <p className="mt-2 text-sm text-amber-700">★★★★★ 4.8 / 5</p>
            <p className="mt-2 text-2xl font-semibold">R 2899.00</p>
            <button
              onClick={function () {
                dispatch(addItem({ id: 'p9', name: 'Crystal Bow Earrings', variant: 'Sterling Silver', price: 2899, image: '/assets/crystal-bow-earrings.png' }));
              }}
              className="mt-4 rounded-xl bg-stone-900 px-5 py-2 font-semibold text-amber-400 hover:bg-stone-700"
            >
              Add to Bag
            </button>
          </div>
        </div>
        <div className="mt-8 border-t border-stone-300 pt-6">
          <h2 className="text-2xl font-semibold">Description</h2>
          <p className="mt-2 text-stone-600">Pretty silver bows with a sparkling teardrop crystal hanging below. Sweet, light and perfect for any day.</p>
          <p className="mt-2 text-stone-600">Category: Earrings</p>
        </div>
      </div>
    );
  }

  if (id === 'p10') {
    productView = (
      <div>
        <div className="mt-4 grid gap-6 md:grid-cols-2">
          <img src="/assets/blush-teardrop-earrings.png" alt="Blush Teardrop Earrings" className="h-72 w-full rounded-xl bg-white object-contain shadow-md" />
          <div>
            <h1 className="text-4xl font-bold">Blush Teardrop Earrings</h1>
            <p className="text-xl text-stone-500">Rose Gold</p>
            <p className="mt-2 text-sm text-amber-700">★★★★★ 4.7 / 5</p>
            <p className="mt-2 text-2xl font-semibold">R 5299.00</p>
            <button
              onClick={function () {
                dispatch(addItem({ id: 'p10', name: 'Blush Teardrop Earrings', variant: 'Rose Gold', price: 5299, image: '/assets/blush-teardrop-earrings.png' }));
              }}
              className="mt-4 rounded-xl bg-stone-900 px-5 py-2 font-semibold text-amber-400 hover:bg-stone-700"
            >
              Add to Bag
            </button>
          </div>
        </div>
        <div className="mt-8 border-t border-stone-300 pt-6">
          <h2 className="text-2xl font-semibold">Description</h2>
          <p className="mt-2 text-stone-600">Long rose gold drops with a soft pink pear-shaped stone, surrounded by tiny crystals. Great for weddings and dinners.</p>
          <p className="mt-2 text-stone-600">Category: Earrings</p>
        </div>
      </div>
    );
  }

  if (id === 'p11') {
    productView = (
      <div>
        <div className="mt-4 grid gap-6 md:grid-cols-2">
          <img src="/assets/golden-knot-earrings.png" alt="Golden Knot Earrings" className="h-72 w-full rounded-xl bg-white object-contain shadow-md" />
          <div>
            <h1 className="text-4xl font-bold">Golden Knot Earrings</h1>
            <p className="text-xl text-stone-500">14k Gold</p>
            <p className="mt-2 text-sm text-amber-700">★★★★★ 4.3 / 5</p>
            <p className="mt-2 text-2xl font-semibold">R 2199.00</p>
            <button
              onClick={function () {
                dispatch(addItem({ id: 'p11', name: 'Golden Knot Earrings', variant: '14k Gold', price: 2199, image: '/assets/golden-knot-earrings.png' }));
              }}
              className="mt-4 rounded-xl bg-stone-900 px-5 py-2 font-semibold text-amber-400 hover:bg-stone-700"
            >
              Add to Bag
            </button>
          </div>
        </div>
        <div className="mt-8 border-t border-stone-300 pt-6">
          <h2 className="text-2xl font-semibold">Description</h2>
          <p className="mt-2 text-stone-600">Small gold studs with two linked rings. Simple but nice, and easy to wear with anything.</p>
          <p className="mt-2 text-stone-600">Category: Earrings</p>
        </div>
      </div>
    );
  }

  if (id === 'p12') {
    productView = (
      <div>
        <div className="mt-4 grid gap-6 md:grid-cols-2">
          <img src="/assets/twisted-gold-hoops.png" alt="Twisted Gold Hoops" className="h-72 w-full rounded-xl bg-white object-contain shadow-md" />
          <div>
            <h1 className="text-4xl font-bold">Twisted Gold Hoops</h1>
            <p className="text-xl text-stone-500">18k Yellow Gold</p>
            <p className="mt-2 text-sm text-amber-700">★★★★★ 4.6 / 5</p>
            <p className="mt-2 text-2xl font-semibold">R 3699.00</p>
            <button
              onClick={function () {
                dispatch(addItem({ id: 'p12', name: 'Twisted Gold Hoops', variant: '18k Yellow Gold', price: 3699, image: '/assets/twisted-gold-hoops.png' }));
              }}
              className="mt-4 rounded-xl bg-stone-900 px-5 py-2 font-semibold text-amber-400 hover:bg-stone-700"
            >
              Add to Bag
            </button>
          </div>
        </div>
        <div className="mt-8 border-t border-stone-300 pt-6">
          <h2 className="text-2xl font-semibold">Description</h2>
          <p className="mt-2 text-stone-600">Chunky twisted hoops with a warm, shiny finish. They catch the light with every move.</p>
          <p className="mt-2 text-stone-600">Category: Earrings</p>
        </div>
      </div>
    );
  }

  if (id === 'p13') {
    productView = (
      <div>
        <div className="mt-4 grid gap-6 md:grid-cols-2">
          <img src="/assets/charm-pendant-necklaces.png" alt="Charm Pendant Necklace" className="h-72 w-full rounded-xl bg-white object-contain shadow-md" />
          <div>
            <h1 className="text-4xl font-bold">Charm Pendant Necklace</h1>
            <p className="text-xl text-stone-500">14k Gold</p>
            <p className="mt-2 text-sm text-amber-700">★★★★★ 4.5 / 5</p>
            <p className="mt-2 text-2xl font-semibold">R 2399.00</p>
            <button
              onClick={function () {
                dispatch(addItem({ id: 'p13', name: 'Charm Pendant Necklace', variant: '14k Gold', price: 2399, image: '/assets/charm-pendant-necklaces.png' }));
              }}
              className="mt-4 rounded-xl bg-stone-900 px-5 py-2 font-semibold text-amber-400 hover:bg-stone-700"
            >
              Add to Bag
            </button>
          </div>
        </div>
        <div className="mt-8 border-t border-stone-300 pt-6">
          <h2 className="text-2xl font-semibold">Description</h2>
          <p className="mt-2 text-stone-600">Choose one fine gold chain with a tiny plane, anchor or cross charm for R2 399.</p>
          <p className="mt-2 text-stone-600">Category: Necklaces</p>
        </div>
      </div>
    );
  }

  if (id === 'p14') {
    productView = (
      <div>
        <div className="mt-4 grid gap-6 md:grid-cols-2">
          <img src="/assets/charm-pendant-necklaces.png" alt="Charm Pendant Necklaces (Set of 3)" className="h-72 w-full rounded-xl bg-white object-contain shadow-md" />
          <div>
            <h1 className="text-4xl font-bold">Charm Pendant Necklaces (Set of 3)</h1>
            <p className="text-xl text-stone-500">14k Gold</p>
            <p className="mt-2 text-sm text-amber-700">★★★★★ 4.7 / 5</p>
            <p className="mt-2 text-2xl font-semibold">R 5999.00</p>
            <button
              onClick={function () {
                dispatch(addItem({ id: 'p14', name: 'Charm Pendant Necklaces (Set of 3)', variant: '14k Gold', price: 5999, image: '/assets/charm-pendant-necklaces.png' }));
              }}
              className="mt-4 rounded-xl bg-stone-900 px-5 py-2 font-semibold text-amber-400 hover:bg-stone-700"
            >
              Add to Bag
            </button>
          </div>
        </div>
        <div className="mt-8 border-t border-stone-300 pt-6">
          <h2 className="text-2xl font-semibold">Description</h2>
          <p className="mt-2 text-stone-600">Get all 3 for R5 999 instead of buying them one by one. A plane, an anchor and a cross on fine gold chains. Layer them or share them.</p>
          <p className="mt-2 text-stone-600">Category: Necklaces</p>
        </div>
      </div>
    );
  }

  if (id === 'p15') {
    productView = (
      <div>
        <div className="mt-4 grid gap-6 md:grid-cols-2">
          <img src="/assets/bridal-blossom-necklace.png" alt="Bridal Blossom Necklace" className="h-72 w-full rounded-xl bg-white object-contain shadow-md" />
          <div>
            <h1 className="text-4xl font-bold">Bridal Blossom Necklace</h1>
            <p className="text-xl text-stone-500">Silver & Crystal</p>
            <p className="mt-2 text-sm text-amber-700">★★★★★ 4.9 / 5</p>
            <p className="mt-2 text-2xl font-semibold">R 13999.00</p>
            <button
              onClick={function () {
                dispatch(addItem({ id: 'p15', name: 'Bridal Blossom Necklace', variant: 'Silver & Crystal', price: 13999, image: '/assets/bridal-blossom-necklace.png' }));
              }}
              className="mt-4 rounded-xl bg-stone-900 px-5 py-2 font-semibold text-amber-400 hover:bg-stone-700"
            >
              Add to Bag
            </button>
          </div>
        </div>
        <div className="mt-8 border-t border-stone-300 pt-6">
          <h2 className="text-2xl font-semibold">Description</h2>
          <p className="mt-2 text-stone-600">A crystal flower necklace with a pear-shaped drop at the front. Made for brides and unforgettable evenings.</p>
          <p className="mt-2 text-stone-600">Category: Necklaces</p>
        </div>
      </div>
    );
  }

  if (id === 'p16') {
    productView = (
      <div>
        <div className="mt-4 grid gap-6 md:grid-cols-2">
          <img src="/assets/rose-gold-radiance-set.png" alt="Rose Gold Radiance Set" className="h-72 w-full rounded-xl bg-white object-contain shadow-md" />
          <div>
            <h1 className="text-4xl font-bold">Rose Gold Radiance Set</h1>
            <p className="text-xl text-stone-500">Rose Gold</p>
            <p className="mt-2 text-sm text-amber-700">★★★★★ 4.8 / 5</p>
            <p className="mt-2 text-2xl font-semibold">R 27999.00</p>
            <button
              onClick={function () {
                dispatch(addItem({ id: 'p16', name: 'Rose Gold Radiance Set', variant: 'Rose Gold', price: 27999, image: '/assets/rose-gold-adiance-set.png' }));
              }}
              className="mt-4 rounded-xl bg-stone-900 px-5 py-2 font-semibold text-amber-400 hover:bg-stone-700"
            >
              Add to Bag
            </button>
          </div>
        </div>
        <div className="mt-8 border-t border-stone-300 pt-6">
          <h2 className="text-2xl font-semibold">Description</h2>
          <p className="mt-2 text-stone-600">Get this lovely set for R27 999. It comes with two pendant necklaces, a sparkling ring, a tennis bracelet and a pair of huggie earrings.</p>
          <p className="mt-2 text-stone-600">Category: Sets</p>
        </div>
      </div>
    );
  }

  if (id === 'p17') {
    productView = (
      <div>
        <div className="mt-4 grid gap-6 md:grid-cols-2">
          <img src="/assets/rose-gold-blush-set.png" alt="Rose Gold Blush Set" className="h-72 w-full rounded-xl bg-white object-contain shadow-md" />
          <div>
            <h1 className="text-4xl font-bold">Rose Gold Blush Set</h1>
            <p className="text-xl text-stone-500">Rose Gold</p>
            <p className="mt-2 text-sm text-amber-700">★★★★★ 4.7 / 5</p>
            <p className="mt-2 text-2xl font-semibold">R 16999.00</p>
            <button
              onClick={function () {
                dispatch(addItem({ id: 'p17', name: 'Rose Gold Blush Set', variant: 'Rose Gold', price: 16999, image: '/assets/rose-gold-blush-set.png' }));
              }}
              className="mt-4 rounded-xl bg-stone-900 px-5 py-2 font-semibold text-amber-400 hover:bg-stone-700"
            >
              Add to Bag
            </button>
          </div>
        </div>
        <div className="mt-8 border-t border-stone-300 pt-6">
          <h2 className="text-2xl font-semibold">Description</h2>
          <p className="mt-2 text-stone-600">Get this set for R16 999. It includes two pendant necklaces, a stone cuff and a pair of knot studs. A gift she will not forget.</p>
          <p className="mt-2 text-stone-600">Category: Sets</p>
        </div>
      </div>
    );
  }

  // if the id in the link does not match any product
  if (productView === null) {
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
    <section className="grid gap-8 md:grid-cols-[1fr_250px]">
      <div>
        <Link to="/" className="text-sm text-stone-600">
          ‹ Back
        </Link>

        {productView}
      </div>

      {/* Bag */}
      <div className="h-fit rounded-xl bg-white p-6 text-center shadow-md">
        <h2 className="text-xl font-semibold">Bag</h2>

        {cartItems.length === 0 && <p className="mt-3 text-sm text-stone-500">Your bag is empty.</p>}

        <div className="mt-4 grid grid-cols-3 gap-2">
          {cartItems.map(function (item) {
            return <img key={item.id} src={item.image} alt={item.name} className="h-16 w-full rounded-xl object-contain" />;
          })}
        </div>

        <p className="mt-4 text-sm">
          Bag Total: <span className="font-semibold">R {total.toFixed(2)}</span>
        </p>

        <Link to="/cart" className="mt-4 inline-block rounded-xl bg-stone-900 px-4 py-2 text-sm font-semibold text-amber-400 hover:bg-stone-700">
          View Bag
        </Link>
      </div>
    </section>
  );
}

export default ProductPage;