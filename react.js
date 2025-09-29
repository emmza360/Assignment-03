
import React, { useState, useEffect } from "react";

const sampleProducts = [
  {
    id: 1,
    title: "Samurai King Resting",
    price: 49.99,
    img: "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?w=1200&q=80"
  },
  {
    id: 2,
    title: "Egg Balloon",
    price: 9.5,
    img: "https://images.unsplash.com/photo-1526406915893-4e7d2f0b4f3b?w=800&q=80"
  }
];

function formatPrice(v) {
  if (typeof v !== "number" || isNaN(v)) return "$0.00";
  return `$${v.toFixed(2)}`;
}

export default function App() {
  const [cartOpen, setCartOpen] = useState(true);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    // init with one sample to show state (optional)
    setCart([]);
  }, []);

  function addToCart(product) {
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id);
      if (existing) {
        return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...prev, { ...product, qty: 1 }];
    });
  }

  function removeFromCart(id) {
    setCart(prev => prev.filter(i => i.id !== id));
  }

  function changeQty(id, delta) {
    setCart(prev => prev.map(i => {
      if (i.id !== id) return i;
      const next = i.qty + delta;
      return { ...i, qty: Math.max(0, next) };
    }).filter(i => i.qty > 0));
  }

  const total = cart.reduce((acc, it) => {
    const price = typeof it.price === 'number' ? it.price : parseFloat(String(it.price).replace(/[^0-9.]/g, ''));
    if (!isNaN(price)) return acc + price * (Number(it.qty) || 0);
    return acc;
  }, 0);

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      {/* HEADER */}
      <header className="bg-white shadow-sm sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="text-xl font-semibold">BEJAMAS_</div>
          <div className="flex items-center gap-4">
            <button
              className="px-3 py-1 rounded bg-blue-600 text-white text-sm"
              onClick={() => setCartOpen(true)}
            >
              Cart ({cart.reduce((s,i)=>s+i.qty,0)})
            </button>
          </div>
        </div>
      </header>

      {/* MAIN LAYOUT */}
      <main className="max-w-6xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* CONTENT */}
        <section className="lg:col-span-8">
          <h2 className="text-lg font-medium mb-3">Samurai King Resting</h2>

          <div className="rounded-lg overflow-hidden shadow-md bg-white">
            <img src={sampleProducts[0].img} alt="hero" className="w-full h-80 object-cover"/>
            <div className="p-4">
              <button
                className="bg-blue-600 text-white px-3 py-1 rounded"
                onClick={() => addToCart(sampleProducts[0])}
              >Add to Cart</button>
            </div>
          </div>

          <h3 className="mt-6 mb-2 font-semibold">People also buy</h3>
          <div className="grid grid-cols-3 gap-3">
            {sampleProducts.map(p => (
              <div key={p.id} className="bg-white rounded shadow p-2 flex flex-col">
                <img src={p.img} alt={p.title} className="h-24 object-cover rounded" />
                <div className="mt-2 text-sm font-medium">{p.title}</div>
                <div className="text-sm text-gray-600">{formatPrice(p.price)}</div>
                <button className="mt-2 text-xs bg-gray-900 text-white py-1 rounded" onClick={() => addToCart(p)}>Add</button>
              </div>
            ))}
          </div>

        </section>

        {/* CART SIDEBAR */}
        <aside className={`lg:col-span-4 ${cartOpen ? '' : 'hidden lg:block'}`}>
          <div className="fixed right-0 top-16 bottom-0 w-full max-w-md lg:relative lg:top-0 lg:max-w-none lg:block">
            <div className="h-full bg-white border-l shadow-lg flex flex-col">
              <div className="p-4 flex items-center justify-between border-b">
                <h4 className="font-semibold">Your Cart</h4>
                <button className="text-gray-500" onClick={() => setCartOpen(false)}>✕</button>
              </div>

              <div className="cart-items p-4 overflow-y-auto flex-1">
                {cart.length === 0 && (
                  <div className="text-sm text-gray-500">Your cart is empty</div>
                )}

                {cart.map(item => (
                  <div key={item.id} className="cart-item flex items-center gap-3 py-3 border-b">
                    <img src={item.img} alt={item.title} className="w-12 h-12 object-cover rounded" />
                    <div className="flex-1">
                      <div className="text-sm font-medium">{item.title}</div>
                      <div className="text-xs text-gray-500">{formatPrice(item.price)}</div>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <div className="text-sm font-medium">{formatPrice(item.price * item.qty)}</div>
                      <div className="flex items-center gap-1">
                        <button className="px-2 py-1 border rounded text-sm" onClick={() => changeQty(item.id, -1)}>-</button>
                        <div className="px-2">{item.qty}</div>
                        <button className="px-2 py-1 border rounded text-sm" onClick={() => changeQty(item.id, 1)}>+</button>
                      </div>
                      <button className="text-xs text-red-600 mt-1" onClick={() => removeFromCart(item.id)}>Remove</button>
                    </div>
                  </div>
                ))}

              </div>

              {/* FOOTER - sticky inside the sidebar */}
              <div className="cart-footer border-t p-4 bg-white">
                <div className="flex-1 text-sm">
                  <div className="text-gray-500">Total</div>
                  <div className="font-semibold">{formatPrice(total)}</div>
                </div>
                <div className="ml-4 w-36">
                  <button className="w-full bg-blue-600 text-white py-2 rounded">Checkout</button>
                </div>
              </div>

            </div>
          </div>
        </aside>
      </main>

      {/* MOBILE FLOATING BAR */}
      <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 lg:hidden z-40">
        <div className="bg-white shadow-lg rounded-full px-4 py-2 flex items-center gap-3">
          <div className="text-sm font-medium">{cart.reduce((s,i)=>s+i.qty,0)} items</div>
          <div className="font-semibold">{formatPrice(total)}</div>
          <button className="ml-2 bg-blue-600 text-white px-3 py-1 rounded" onClick={() => setCartOpen(true)}>Open</button>
        </div>
      </div>

    </div>
  );
}
