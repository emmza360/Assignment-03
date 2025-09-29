
import React, { useState, useEffect } from "react";

const sampleProducts = [
  {
    title: "Samurai King Resting",
    size: "1020 x 1020 pixel",
    price: 3.89,
    img: "d5780646bea3c9f2aa2b94f1724c9124e6c9956e (1).jpg",
    weight: "200px",
    height: "150px",
  },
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
          
          </div>
        </div>
      </header>

      {/* MAIN LAYOUT */}
      <main className="max-w-6xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* CONTENT */}
        <section className="lg:col-span-8">
          <h2 className="text-lg font-medium mb-3">Samurai King Resting <button
              className="px-3 py-1 rounded bg-blue-600 text-white text-sm"
              onClick={() => setCartOpen(true)}
            >
              Cart ({cart.reduce((s,i)=>s+i.qty,0)})
            </button></h2>

          <div className="rounded-lg overflow-hidden shadow-md bg-white">
            <img src={sampleProducts[0].img} alt="hero" className="w-full h-80 object-cover" weight="250px" height="450px" width="1000px"  />
            <div className="p-4">
              <button
                className="bg-blue-600 text-white px-3 py-1 rounded"
                onClick={() => addToCart(sampleProducts[0])}
              >Add to Cart</button>
            </div>
          </div>

          <h3>About the Samurai King Resting</h3>
          <h5>Pets</h5>
            <p>
      <span style={{ marginRight: "590px" }}>So how did the classical Latin become so incoherent? According to McClintock, a 15th<br></br> century typesetter likely scrambled part of Cicero's De Finibus in order to provide <br></br>placeholder text to mockup various fonts for a type specimen book.So how did the <br></br>classical Latin become so incoherent? According to McClintock, a 15th century<br></br> typesetter likely scrambled part of Cicero's De Finibus in order to provide placeholder <br></br> <br></br>

text to mockup various fonts for a type specimen book.So how did the classical Latin<br></br> become so incoherent? According to McClintock.</span></p>  
      
          
          <h4 className="mt-6 mb-2 font-semibold">People also buy</h4>
          <img src= "1fe1951955ca15c8654e7c844e63c87602c6398a.jpg" alt= "inline" className="h-24 object-cover rounded" weight="50px" height="50px" style={{ marginRight: "5px" }} />
          <img src= "290eabbe1dbdf80f154ea4305f0d967d21a15c73.jpg" alt= "inline" className="h-24 object-cover rounded" weight="50px" height="50px" style={{ marginRight: "5px" }} />
          <img src= "181073208d67e79fbec0263b9ca56f0c69f4f64c.jpg" alt="inline" className="h-24 object-cover rounded" weight="50px" height="50px" style={{ marginRight: "5px" }} />
          <h3>Details </h3>
          <p>Size: 1020 x 1020 pixel</p>
          <p>Size: 15 mb</p>
          <hr></hr>

         <h3>Photography / Premium Photos</h3>
         <h4>Category</h4>
         <ul>
          <input type= "checkbox"></input>
          People
          <br></br>
          <input type= "checkbox"></input>
          Premium
          <br></br>
          <input type= "checkbox"></input>
          Pets
          <br></br>
          <input type= "checkbox"></input>
          Food
          <br></br>
          <input type= "checkbox"></input>
          Landmarks
          <br></br>
          <input type= "checkbox"></input>
          Cities
          <br></br>
          <input type= "checkbox"></input>
          Nature
         </ul>
         <hr />
         
         <ul>
          <h4>Price range</h4>
           <input type= "checkbox"></input>
           Lower than $20
           <br></br>
           <input type= "checkbox"></input>
           $20 - $100
           <br></br>
           <input type= "checkbox"></input>
           $100 - $200
           <br></br>
           <input type= "checkbox"></input>
           More than $200
           <br></br>
         </ul>
         
            
          
          <img src= "2e67fa6413284b98f11a3a99b332e1a5e5f7ac6a.jpg" alt= "inline" className="h-24 object-cover rounded" weight="100px" height="150px" style={{ display: "inline-block", marginCenter: "30px" }}/>
          <div className="grid grid-cols-3 gap-3">
            {sampleProducts.map(p => (
              <div className="bg-white rounded shadow p-2 flex flex-col">
                <button className="h-24 object-cover rounded" onClick={() => addToCart(p)}>Add to Cart</button>
                <p>People</p>
                <h3>Red Bench</h3>
                <div className="text-sm text-gray-600">{formatPrice(3.89)}</div>
              </div>
            ))}
          </div>
          <br />
          <img src= "181073208d67e79fbec0263b9ca56f0c69f4f64c.jpg" alt= "inline" className="h-24 object-cover rounded" weight="100px" height="150px" style={{ display: "inline-block", marginCenter: "10px" }}/>
          <div className="grid grid-cols-3 gap-3">
            {sampleProducts.map(p => (
              <div className="bg-white rounded shadow p-2 flex flex-col">
                <button className="h-24 object-cover rounded" onClick={() => addToCart(p)}>Add to Cart</button>
                <p>Food</p>
                <h3>Egg Balloon</h3>
                <div className="text-sm text-gray-600">{formatPrice(93.89)}</div>
              </div>
            ))}
          </div>
          <br />
           <img src= "181073208d67e79fbec0263b9ca56f0c69f4f64c.jpg" alt= "inline" className="h-24 object-cover rounded" weight="100px" height="150px" style={{ marginRight: "5px" }}/>
          <div className="grid grid-cols-3 gap-3">
            {sampleProducts.map(p => (
              <div className="bg-white rounded shadow p-2 flex flex-col">
                <button className="h-24 object-cover rounded" onClick={() => addToCart(p)}>Add to Cart</button>
                <p>Food</p>
                <h3>Egg Balloon</h3>
                <div className="text-sm text-gray-600">{formatPrice(93.89)}</div>
              </div>
            ))}
          </div>
          <br />
          <img src= "3acb6992b2b44d389b4ecc48df0f4d13bfc64742.png" alt= "inline" className="h-24 object-cover rounded" weight="100px" height="150px" style={{ marginRight: "5px" }}/>
          <div className="grid grid-cols-3 gap-3">
            {sampleProducts.map(p => (
              <div className="bg-white rounded shadow p-2 flex flex-col">
                <button className="h-24 object-cover rounded" onClick={() => addToCart(p)}>Add to Cart</button>
                <p>People</p>
                <h3>Man</h3>
                <div className="text-sm text-gray-600">{formatPrice(100.0)}</div>
              </div>
            ))}
          </div>
          <br />
          <img src= "53e64f83ee1f8af93a676bd5a433158ab808cc93.jpg" alt= "inline" className="h-24 object-cover rounded" weight="100px" height="150px" style={{ marginRight: "5px" }}/>
          <div className="grid grid-cols-3 gap-3">
            {sampleProducts.map(p => (
              <div className="bg-white rounded shadow p-2 flex flex-col">
                <button className="h-24 object-cover rounded" onClick={() => addToCart(p)}>Add to Cart</button>
                <p>Landmarks</p>
                <h3>Architecture</h3>
                <div className="text-sm text-gray-600">{formatPrice(101.0)}</div>
              </div>
            ))}
          </div>
          <br />
           <img src= "53e64f83ee1f8af93a676bd5a433158ab808cc93.jpg" alt= "inline" className="h-24 object-cover rounded" weight="100px" height="150px" style={{ marginRight: "5px" }}/>
          <div className="grid grid-cols-3 gap-3">
            {sampleProducts.map(p => (
              <div className="bg-white rounded shadow p-2 flex flex-col">
                <button className="h-24 object-cover rounded" onClick={() => addToCart(p)}>Add to Cart</button>
                <p>Landmarks</p>
                <h3>Architecture</h3>
                <div className="text-sm text-gray-600">{formatPrice(101.0)}</div>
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
                  <div key={item.id= 2} className="cart-item flex items-center gap-3 py-3 border-b">
                    <img src= "2e67fa6413284b98f11a3a99b332e1a5e5f7ac6a.jpg" alt= "People" weight="100px" height="150px"  className="w-12 h-12 object-cover rounded" />
                    <div className="flex-1">
                      <div className="text-sm font-medium">Red Bench</div>
                      <div className="text-xs text-gray-500">{formatPrice(3.89)}</div>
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
