import React, { useState, useEffect } from 'react'
import Nav from './components/Nav'
import products from './data/products'

const App = () => {


  const [isCartOpen, setIsCartOpen] = useState(false)
  const [cart, setCart] = useState([])
  const [hydrated, setHydrated] = useState(false)
  let isAlreadyInCart = null

  const cartAdded = cart.length

  useEffect(() => {
    try {
      const stored = localStorage.getItem('cart')
      if (stored) {
        const parsed = JSON.parse(stored)
        if (Array.isArray(parsed)) {
          setCart(parsed)
        }
      }
    } catch {}
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (!hydrated) return
    try {
      localStorage.setItem('cart', JSON.stringify(cart))
    } catch {}
  }, [cart, hydrated])

  const addTocart = (id) => {
      setCart(prev => {
        const item = products.find(i => i.id === id)
        if (!item) return prev

        isAlreadyInCart = prev.find(i => i.id === id)
        if (isAlreadyInCart) return prev
        return [...prev, {...item, quantity:1}]
      })

      
       
  }

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id))
    setCartAdded(c => c - 1)
  }

  const changeQty = (id, delta) => {
    setCart(prev => prev.map(i => (i.id === id ? { ...i, quantity: Math.max(1, i.quantity + delta) } : i)))
  }

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const checkoutWhatsApp = () => {
    if (cart.length === 0) return;
    const phone = '2349137466167'; // replace with your WhatsApp number (country code + number)
    const summary = cart
      .map(i => `${i.name} x${i.quantity} - $${(i.price * i.quantity).toFixed(2)}\nImage: ${i.image}`)
      .join('\n\n');
    const message = encodeURIComponent(`Hello, I'd like to place an order:\n\n${summary}\n\nTotal: $${total.toFixed(2)}`);
    const url = `https://wa.me/${phone}?text=${message}`;
    window.open(url, '_blank');
  }

  return (
    <>
    <Nav cartAdded={cartAdded} isCartOpen={isCartOpen} setIsCartOpen={setIsCartOpen} />

    {/* beggining of cart */}
{
   isCartOpen && (
     <div className='fixed top-16 right-0 sm:right-4 w-full sm:w-96 md:w-xl lg:w-[36rem] max-h-[70vh] overflow-y-auto bg-gray-900/95 backdrop-blur border border-gray-700 rounded-none sm:rounded-xl p-4 sm:p-5 shadow-2xl z-50'>
      <div className='flex items-center justify-between mb-4'>
        <h2 className='text-xl font-semibold'>Shopping Cart</h2>
        <span className='text-sm text-gray-400'>Items: {cart.length}</span>
      </div>


      <div className='text-gray-400 my-7'>Total: ${total.toFixed(2)}</div>
      {cart.length === 0 ? (
        <div className='flex items-center justify-center h-32 text-gray-400'>
          Your cart is empty
        </div>
      ) : (
        <ul className='space-y-3'>
          {cart.map(item => (
            <li key={item.id} className='flex items-center justify-between gap-3 sm:gap-4 p-3 sm:p-4 rounded-lg border border-gray-700 bg-gray-800/60'>
              <div className='flex items-center gap-3 sm:gap-4 flex-1'>
                <img src={item.image} alt={item.name} className='h-16 w-16 sm:h-20 sm:w-20 rounded object-cover border border-gray-700' />
                <div>
                   <span className='font-medium'>{item.name}</span>
                    <div className='text-gray-400'>${item.price.toFixed(2)}</div>
                </div>
               
              </div>
              <div className='flex items-center gap-2'>
                <button className='h-8 w-8 grid place-items-center rounded-md bg-gray-700 hover:bg-gray-600 transition' aria-label={`Decrease ${item.name} quantity`} onClick={() => changeQty(item.id, -1)}>-</button>
                <span className='min-w-6 text-center font-semibold'>{item.quantity}</span>
                <button className='h-8 w-8 grid place-items-center rounded-md bg-gray-700 hover:bg-gray-600 transition'  onClick={() => changeQty(item.id, 1)}>+</button>
              </div>
              <button className='ml-2 px-3 py-2 rounded-md bg-red-600 hover:bg-red-700 transition text-sm' onClick={() => removeFromCart(item.id)}>
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
      <div className='mt-5'>
        <button
          className='w-full py-3 rounded-md bg-[#25D366] hover:bg-[#1EBF58] text-black font-semibold transition disabled:opacity-60 disabled:cursor-not-allowed'
          disabled={cart.length === 0}
          onClick={checkoutWhatsApp}
        >
          Checkout via WhatsApp
        </button>
      </div>
     </div>
   )
}
   

    {/* end of cart */}

    <section className='max-w-6xl w-[90%] mx-auto'>
      <div className=' py-10'>
        <h1 className='text-3xl font-bold mb-6'>Welcome to Simple Cart</h1>
        <p className='text-gray-400'>Browse our collection of awesome products and add them to your cart!</p>
      </div>

      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 pb-10'>
        {
          products.map((product) => (
            <div key={product.id} className='border border-gray-700 rounded-lg overflow-hidden hover:shadow-lg transition-shadow bg-gray-800'>
               <div className='overflow-hidden'>
                <img  src={product.image} alt="" className='w-full h-58 hover:scale-[1.2] transition-all duration-300 object-cover' />
               </div>

               <div className='px-4 py-2'>
                <h2 className='text-xl font-semibold mt-2'>{product.name}</h2>
                <p className='text-gray-400 mt-1 mb-4'>${product.price.toFixed(2)}</p>
                <button 
                  className={`mt-8 w-full px-4 py-2 text-white rounded transition cursor-pointer ${
                    cart.some(i => i.id === product.id)
                      ? 'bg-gray-600 cursor-not-allowed'
                      : 'bg-blue-600 hover:bg-blue-700'
                  }`}
                  onClick={() => addTocart(product.id)}
                  disabled={cart.some(i => i.id === product.id)}
                >
                  {cart.some(i => i.id === product.id) ? 'In Cart' : 'Add to Cart'}
                </button>
               </div>
            </div>
          ))
        }
      </div>
    </section>
    </>
  )
}

export default App